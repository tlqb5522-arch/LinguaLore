import time
from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM

app = Flask(__name__)

# Cho phép Extension gọi API
CORS(app)

print("Loading NLLB model...")

MODEL_NAME = "facebook/nllb-200-distilled-600M"

tokenizer = AutoTokenizer.from_pretrained(
    MODEL_NAME
)

model = AutoModelForSeq2SeqLM.from_pretrained(
    MODEL_NAME
)

print(model.generation_config)

print("Model loaded!")

@app.route("/translate", methods=["POST"])
def translate_text():

    data = request.json

    text = data.get(
        "text",
        ""
    )

    if not text:

        return jsonify({
            "translation": ""
        })

    # Chuẩn hóa dấu ngoặc
    text = text.replace("“", "\"")
    text = text.replace("”", "\"")
    text = text.replace("’", "'")

    tokenizer.src_lang = "eng_Latn"

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        max_length=1024
    )

    print(
        f"Input chars: {len(text)}"
    )

    start = time.time()

    translated_tokens = model.generate(
        **inputs,
        forced_bos_token_id=tokenizer.convert_tokens_to_ids(
            "vie_Latn"
        ),
        max_new_tokens=512
    )

    print(
        f"Generate time: {time.time() - start:.2f}s"
    )

    translated_text = tokenizer.batch_decode(
        translated_tokens,
        skip_special_tokens=True
        )[0]
    
    print(
        f"Input chars: {len(text)}"
    )
    
    print(
        f"Output chars: {len(translated_text)}"
    )
    
    print(
        f"Đã dịch {len(text)} ký tự"
        )
    
    return jsonify({
        "translation": translated_text
        })


if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000
    )