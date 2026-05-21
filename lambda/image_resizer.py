from PIL import Image
import io

def resize_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes))

    img = img.resize((300, 300))

    buffer = io.BytesIO()
    img.save(buffer, format="JPEG")

    return buffer.getvalue()
