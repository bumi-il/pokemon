# imports
import requests
from app import app
from app.db import db
from app.models import Pokemon

# constants
POKEAPI_URL = "https://pokeapi.co/api/v2/pokemon/"

# functions
def prepare_data():
    session = requests.Session()
    
    # cleaning DB
    print("Cleaning DB... ⏳")
    pokemons = Pokemon.query.order_by(Pokemon.id).all()
    for pokemon in pokemons:
        db.session.delete(pokemon)
        
    db.session.commit()
    print(f"Deleted {len(pokemons)} rows.")
    print("DB cleaned! 🗑️")
    
    # getting new data from API
    print("Getting new data from API... ⏳")
    res = session.get(POKEAPI_URL)
    data = res.json()
    count = data['count']
    next = data['next']
    
    pokemons = data['results']
    while next:
        res = session.get(next)
        data = res.json()
        next = data['next']
        pokemons += data['results']
        
    print(f"Got {count} pokemons from API! 🎉")
    
    print("Getting details for each pokemon... ⏳")
    for pokemon in pokemons:
        print(f"Getting details for {pokemon['name']}... ({pokemons.index(pokemon)+1}/{count})")
        res = session.get(pokemon['url'])
        data = res.json()
        
        id = data.get('id')
        name = data.get('name')

        abilities = ", ".join(
            ability.get('ability', {}).get('name', '')
            for ability in data.get('abilities', [])
        )

        base_experience = data.get('base_experience')

        cries = data.get('cries', {})
        latest_cry = cries.get('latest')
        legacy_cry = cries.get('legacy')

        height = data.get('height')
        weight = data.get('weight')

        sprites = data.get('sprites', {})
        sprites_front_default = sprites.get('front_default')

        sprites_best_front_default = (
            sprites.get('other', {})
                .get('official-artwork', {})
                .get('front_default')
        )

        stats = data.get('stats', [])

        hp = stats[0].get('base_stat') if len(stats) > 0 else None
        attack = stats[1].get('base_stat') if len(stats) > 1 else None
        defense = stats[2].get('base_stat') if len(stats) > 2 else None
        special_attack = stats[3].get('base_stat') if len(stats) > 3 else None
        special_defense = stats[4].get('base_stat') if len(stats) > 4 else None
        speed = stats[5].get('base_stat') if len(stats) > 5 else None

        # adding to DB
        pokemon = Pokemon(
            id=id,
            name=name,
            abilities=abilities,
            base_experience=base_experience,
            latest_cry=latest_cry,
            legacy_cry=legacy_cry,
            height=height,
            weight=weight,
            sprites_front_default=sprites_front_default,
            sprites_best_front_default=sprites_best_front_default,
            hp=hp,
            attack=attack,
            defense=defense,
            special_attack=special_attack,
            special_defense=special_defense,
            speed=speed
        )
        db.session.add(pokemon)
        print(f"Got details for {pokemon.name}! 🎉")
        
        
    db.session.commit()
    print("Got details for all pokemons! 🎉")
    print("Done! 🎉")


# run
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        prepare_data()

        
    