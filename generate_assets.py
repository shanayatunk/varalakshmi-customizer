from PIL import Image, ImageDraw

def create_body():
    img = Image.new('RGBA', (200, 300), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Draw a saree/bell shape
    d.polygon([(100, 50), (20, 280), (180, 280)], fill=(200, 50, 50, 255))
    # Draw neck/shoulder
    d.polygon([(80, 50), (120, 50), (120, 20), (80, 20)], fill=(200, 150, 100, 255))
    img.save('public/body.png')

def create_face():
    img = Image.new('RGBA', (60, 80), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Draw oval face
    d.ellipse([(0, 0), (60, 80)], fill=(255, 200, 50, 255))
    # Draw eyes and smile
    d.ellipse([(15, 20), (25, 30)], fill=(0, 0, 0, 255))
    d.ellipse([(35, 20), (45, 30)], fill=(0, 0, 0, 255))
    d.arc([(15, 40), (45, 60)], 0, 180, fill=(0, 0, 0, 255), width=3)
    img.save('public/face.png')

def create_crown():
    img = Image.new('RGBA', (80, 50), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Draw pointy crown
    d.polygon([(0, 50), (10, 0), (40, 20), (70, 0), (80, 50)], fill=(255, 215, 0, 255))
    img.save('public/crown.png')

create_body()
create_face()
create_crown()
print("Generated transparent PNGs in public/")
