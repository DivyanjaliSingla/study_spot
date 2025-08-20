# question_generator.py
def generate_question(sentence):
    if not sentence:
        return None
    return f"What is meant by: '{sentence.strip()}'?"
