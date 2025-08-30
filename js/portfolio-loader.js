    const portfolioDiv = document.getElementById("portfolio");
    const totalPhotos = 10;
    const path = "photos/";

    const loadedImages = [];

    function shuffleArray(array) {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
    }

    let loadedCount = 0;

    for (let i = 1; i <= totalPhotos; i++) {
      const fileName = `img${i}.jpg`;
      const img = new Image();
      img.src = `${path}${fileName}`;
      img.alt = `UGC ${i}`;

      img.onload = () => {
        loadedImages.push(img);
        loadedCount++;

        if (loadedCount === totalPhotos) {
          shuffleArray(loadedImages);
          loadedImages.forEach(image => portfolioDiv.appendChild(image));
        }
      };

      img.onerror = () => {
        loadedCount++;
        if (loadedCount === totalPhotos) {
          shuffleArray(loadedImages);
          loadedImages.forEach(image => portfolioDiv.appendChild(image));
        }
      };
    }