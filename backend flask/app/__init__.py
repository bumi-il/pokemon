from flask import Flask
from openai import OpenAI

app = Flask(__name__)

app.config.from_object('app.config.Config')

client = OpenAI(api_key=app.config['OPENAI_SECRET_KEY'])
