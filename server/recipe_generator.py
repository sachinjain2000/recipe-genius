#!/usr/bin/env python3
"""
Recipe Generator using Qwen2.5-0.5B
A modern, efficient small language model for recipe generation
"""

import sys
import json
from transformers import AutoTokenizer, AutoModelForCausalLM
import torch

# Model configuration
MODEL_NAME = "Qwen/Qwen2.5-0.5B-Instruct"
device = "cuda" if torch.cuda.is_available() else "cpu"

# Global model and tokenizer (loaded once)
model = None
tokenizer = None

def load_model():
    """Load the Qwen2.5 model and tokenizer"""
    global model, tokenizer
    
    if model is None:
        print("Loading Qwen2.5-0.5B model...", file=sys.stderr)
        tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
        model = AutoModelForCausalLM.from_pretrained(
            MODEL_NAME,
            torch_dtype=torch.float32,  # Use float32 for CPU
            device_map="auto"
        )
        print(f"Model loaded successfully on {device}", file=sys.stderr)

def generate_recipe(ingredients, dietary_restrictions=None, cuisine=None, difficulty="medium", cooking_time=None):
    """
    Generate a recipe based on user inputs
    
    Args:
        ingredients: List of available ingredients
        dietary_restrictions: List of dietary restrictions (vegan, gluten-free, etc.)
        cuisine: Preferred cuisine style
        difficulty: Cooking difficulty level (easy, medium, hard)
        cooking_time: Maximum cooking time in minutes
    
    Returns:
        dict: Generated recipe with title, description, ingredients, instructions
    """
    load_model()
    
    # Build the prompt
    prompt = f"""You are a professional chef AI assistant. Generate a detailed recipe based on the following requirements:

Available Ingredients: {', '.join(ingredients)}
"""
    
    if dietary_restrictions:
        prompt += f"Dietary Restrictions: {', '.join(dietary_restrictions)}\n"
    
    if cuisine:
        prompt += f"Cuisine Style: {cuisine}\n"
    
    prompt += f"Difficulty Level: {difficulty}\n"
    
    if cooking_time:
        prompt += f"Maximum Cooking Time: {cooking_time} minutes\n"
    
    prompt += """
Please provide a recipe in the following JSON format:
{
  "title": "Recipe name",
  "description": "Brief description",
  "servings": 4,
  "cookingTime": 30,
  "difficulty": "medium",
  "cuisine": "Italian",
  "dietaryTags": ["vegetarian"],
  "ingredients": [
    {"name": "ingredient name", "quantity": "1", "unit": "cup"}
  ],
  "instructions": [
    "Step 1 instructions",
    "Step 2 instructions"
  ]
}

Generate only the JSON, no additional text.
"""
    
    # Prepare messages for chat format
    messages = [
        {"role": "system", "content": "You are a professional chef AI that generates recipes in JSON format."},
        {"role": "user", "content": prompt}
    ]
    
    # Apply chat template
    text = tokenizer.apply_chat_template(
        messages,
        tokenize=False,
        add_generation_prompt=True
    )
    
    # Tokenize
    model_inputs = tokenizer([text], return_tensors="pt").to(device)
    
    # Generate
    generated_ids = model.generate(
        model_inputs.input_ids,
        max_new_tokens=1024,
        temperature=0.7,
        top_p=0.9,
        do_sample=True,
        pad_token_id=tokenizer.eos_token_id
    )
    
    # Decode
    generated_ids = [
        output_ids[len(input_ids):] for input_ids, output_ids in zip(model_inputs.input_ids, generated_ids)
    ]
    
    response = tokenizer.batch_decode(generated_ids, skip_special_tokens=True)[0]
    
    # Try to extract JSON from response
    try:
        # Find JSON in the response
        start_idx = response.find('{')
        end_idx = response.rfind('}') + 1
        
        if start_idx != -1 and end_idx > start_idx:
            json_str = response[start_idx:end_idx]
            recipe_data = json.loads(json_str)
            return recipe_data
        else:
            # Fallback: create structured response
            return {
                "title": "Custom Recipe",
                "description": response[:200] if len(response) > 200 else response,
                "servings": 4,
                "cookingTime": cooking_time or 30,
                "difficulty": difficulty,
                "cuisine": cuisine or "International",
                "dietaryTags": dietary_restrictions or [],
                "ingredients": [{"name": ing, "quantity": "as needed", "unit": ""} for ing in ingredients],
                "instructions": ["Follow the description above for cooking instructions."]
            }
    except json.JSONDecodeError:
        # Fallback response
        return {
            "title": "Custom Recipe with " + ", ".join(ingredients[:3]),
            "description": "A delicious recipe created with your available ingredients.",
            "servings": 4,
            "cookingTime": cooking_time or 30,
            "difficulty": difficulty,
            "cuisine": cuisine or "International",
            "dietaryTags": dietary_restrictions or [],
            "ingredients": [{"name": ing, "quantity": "as needed", "unit": ""} for ing in ingredients],
            "instructions": [
                "Prepare all ingredients",
                "Follow standard cooking techniques for these ingredients",
                "Season to taste and serve"
            ]
        }

def main():
    """Main function for CLI usage"""
    if len(sys.argv) < 2:
        print("Usage: python recipe_generator.py '<ingredients_json>'", file=sys.stderr)
        sys.exit(1)
    
    try:
        # Parse input JSON
        input_data = json.loads(sys.argv[1])
        
        ingredients = input_data.get('ingredients', [])
        dietary_restrictions = input_data.get('dietaryRestrictions', [])
        cuisine = input_data.get('cuisine')
        difficulty = input_data.get('difficulty', 'medium')
        cooking_time = input_data.get('cookingTime')
        
        # Generate recipe
        recipe = generate_recipe(
            ingredients=ingredients,
            dietary_restrictions=dietary_restrictions,
            cuisine=cuisine,
            difficulty=difficulty,
            cooking_time=cooking_time
        )
        
        # Output JSON
        print(json.dumps(recipe, indent=2))
        
    except Exception as e:
        print(json.dumps({"error": str(e)}), file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
