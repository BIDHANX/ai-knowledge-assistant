# import os
# import google.generativeai as genai

# from dotenv import load_dotenv

# load_dotenv()

# genai.configure(
#     api_key=os.getenv("GEMINI_API_KEY")
# )

# model = genai.GenerativeModel("gemini-2.0-flash")

# def ask_gemini(question):
#     response = model.generate_content(question)
#     return response.text

import os
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

print("Loaded API Key:", api_key)

genai.configure(api_key=api_key)

model = genai.GenerativeModel("gemini-2.5-flash")

def ask_gemini(question):
    response = model.generate_content(question)
    return response.text