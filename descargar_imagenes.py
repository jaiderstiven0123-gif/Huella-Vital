from pathlib import Path
from urllib.request import urlretrieve

imagenes = {
    "golden_retriever.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Retriever_2020_7.jpg",
    "german_shepherd.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/20110425_German_Shepherd_Dog_8505.jpg",
    "labrador.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retriever_Dog.jpg",
    "beagle.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/Dog_beagle.jpg",
    "siamese.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/Niobe050905-Siamese_Cat.jpeg",
    "maine_coon.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/Maine_Coon_female.jpg",
    "persian.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/GatoPersa.jpg",
    "bengal.jpg": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Bengal_Cat.jpg"
}

carpeta = Path("assets/images/animales")
carpeta.mkdir(parents=True, exist_ok=True)

for nombre, url in imagenes.items():
    destino = carpeta / nombre
    urlretrieve(url, destino)
    print(f"Descargada: {destino}")
