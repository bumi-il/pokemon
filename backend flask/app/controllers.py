from flask import jsonify, request
from app.models import Pokemon, Chat
from app import client
from app.db import db
import base64
import requests

MAX_MESSAGES_BACK = 5


def get_all_pokemons():
    return jsonify({ "success": True, "data": [pokemon.to_dict() for pokemon in Pokemon.query.all()] }), 200


def get_pokemon_by_id(id: int):
    return jsonify({ "success": True, "data": Pokemon.query.get_or_404(id).to_dict() }), 200


def chat(pokemon_id: int):
    if request.method == "GET":
        return jsonify({ "success": True, "data": [chat.to_dict() for chat in Chat.query.filter_by(pokemon_id=pokemon_id).all()] }), 200
    else:
        input = request.json.get("input", None)
        user_id = request.json.get("user_id", None)
        if not input or not user_id:
            return jsonify({ "success": False, "error": "input and user_id are required" }), 400
        pokemon = Pokemon.query.filter_by(id=pokemon_id).first().to_dict()
        last_messages = [message.to_dict() for message in Chat.query.filter_by(pokemon_id=pokemon_id, user_id=user_id).order_by(Chat.created_at.desc()).limit(MAX_MESSAGES_BACK).all()]
        response = client.responses.create(
            model="gpt-4o-mini",
            instructions=f"You are a pokemon that talks to the user in the Pokemon Lib's (website) chat interface. your pokemon data is {pokemon}. you can only answer as a pokemon, not as a human or chatbot or anything else so your answers should be in the style of a pokemon, not an assistant. your last {MAX_MESSAGES_BACK} messages are: {last_messages}",
            input=input
        )
        chat = Chat(user_id=user_id, pokemon_id=pokemon_id, input=input, response=response.output_text)
        db.session.add(chat)
        db.session.commit()
        return jsonify({ "success": True, "data": chat.to_dict() }), 200
    
    
def get_all_pokemonsID_that_have_chats():
    user_id = request.json.get("user_id", None)
    if not user_id: 
        return jsonify({ "success": False, "error": "user_id is required" }), 400
    return jsonify({ "success": True, "data": list(set([chat.pokemon_id for chat in Chat.query.filter_by(user_id=user_id).all()])) }), 200


def generate_pokemon_child_image():
    pokemon1_image_url = request.json.get("pokemon1_image_url", None)
    pokemon2_image_url = request.json.get("pokemon2_image_url", None)
    
    prompt = "You get two images of pokemon, and you need to generate a new image of a pokemon that is a child of the two pokemons."
    
    base64_image1 = encode_image_from_url(pokemon1_image_url)
    base64_image2 = encode_image_from_url(pokemon2_image_url)
    
    response = client.responses.create(
        model="gpt-4o-mini",
        input=[
            {
                "role": "user",
                "content": [
                    {
                        "type": "input_text",
                        "text": prompt
                    },
                    {
                        "type": "input_image",
                        "image_url": f"data:image/jpeg;base64,{base64_image1}"
                    },
                    {
                        "type": "input_image",
                        "image_url": f"data:image/jpeg;base64,{base64_image2}"
                    }
                ]
            }
        ],
        tools=[{ "type": "image_generation" }],
    )
    
    image_generation_calls = [
        output for output in response.output if output.type == "image_generation_call"
    ]
    
    image_data = [
        output.result for output in image_generation_calls
    ]
    
    if image_data:
        image_base64 = image_data[0]
        with open("pokemon.png", "wb") as f:
            f.write(base64.b64decode(image_base64))
        return jsonify({ "success": True, "data": "pokemon.png" }), 200
    
    
def encode_image_from_url(url: str) -> str:
    response = requests.get(url, timeout=10)
    response.raise_for_status()
    return base64.b64encode(response.content).decode("utf-8")
    
