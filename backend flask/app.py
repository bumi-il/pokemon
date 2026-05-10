from flask_cors import CORS
from app import app
from app.db import db
from app.controllers import get_all_pokemons, get_pokemon_by_id, chat, get_all_pokemonsID_that_have_chats, generate_pokemon_child_image

CORS(app)

# routes
app.add_url_rule('/', 'get_all_pokemons', get_all_pokemons)
app.add_url_rule('/<int:id>', 'get_pokemon_by_id', get_pokemon_by_id)
app.add_url_rule('/<int:pokemon_id>/chat', 'chat', chat, methods=['GET', 'POST'])
app.add_url_rule('/pokemons_with_chats', 'get_all_pokemonsID_that_have_chats', get_all_pokemonsID_that_have_chats, methods=['POST'])
app.add_url_rule('/generate_pokemon_child_image', 'generate_pokemon_child_image', generate_pokemon_child_image, methods=['POST'])

# run
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
    