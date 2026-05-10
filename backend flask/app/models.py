from app.db import db
from datetime import datetime

class Pokemon(db.Model):
    __bind_key__ = "pokemon"
    _id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    id = db.Column(db.Integer)
    name = db.Column(db.String(100), nullable=False)
    abilities = db.Column(db.String)
    base_experience = db.Column(db.Integer)
    latest_cry = db.Column(db.String)
    legacy_cry = db.Column(db.String)
    height = db.Column(db.Integer)
    weight = db.Column(db.Integer)
    sprites_front_default = db.Column(db.String)
    sprites_best_front_default = db.Column(db.String)
    hp = db.Column(db.Integer)
    attack = db.Column(db.Integer)
    defense = db.Column(db.Integer)
    special_attack = db.Column(db.Integer)
    special_defense = db.Column(db.Integer)
    speed = db.Column(db.Integer)
    
    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "abilities": [ability.strip() for ability in self.abilities.split(",")],
            "base_experience": self.base_experience,
            "cries": { 
                "latest": self.latest_cry,
                "legacy": self.legacy_cry
            },
            "height": self.height,
            "weight": self.weight,
            "sprites": {
                "front_default": self.sprites_front_default,
                "best_front_default": self.sprites_best_front_default
            },
            "stats": {
                "hp": self.hp,
                "attack": self.attack,
                "defense": self.defense,
                "special_attack": self.special_attack,
                "special_defense": self.special_defense,
                "speed": self.speed
            }
        }
    
    
class Chat(db.Model):
    __bind_key__ = "chat"
    _id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, nullable=False)
    pokemon_id = db.Column(db.Integer, nullable=False)
    input = db.Column(db.String(1000), nullable=False)
    response = db.Column(db.String(1000), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.now(), nullable=False)
    
    def to_dict(self):
        return {
            "pokemon_id": self.pokemon_id,
            "input": self.input,
            "response": self.response,
            "created_at": self.created_at
        }
    