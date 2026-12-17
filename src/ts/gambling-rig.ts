



import { runForDuration, getRandomInt } from "./helpers";

function getAllImages() {
    const imagePaths: string[] = [
        "src/assets/images/damn.png",
        "src/assets/images/expear.png",
        "src/assets/images/microwaved-expie.png",
        "src/assets/images/pancake.png"
    ];

    return imagePaths;
}

export function enableButtonBehavior() {
    const button = document.getElementById("start-button");
    if (!button) {
        console.error("enableButtonBehavior() >> button id is undefined.");
        return;
    }

    button.addEventListener('click', () => {
        const allImagePaths = getAllImages();
        const image1 = document.getElementById("slot1-image") as HTMLImageElement;
        const image2 = document.getElementById("slot2-image") as HTMLImageElement;
        const image3 = document.getElementById("slot3-image") as HTMLImageElement;
        const allImages = [image1, image2, image3];

        // Run for 5 seconds with 50ms delay
        runForDuration(() => {
            let randomNumber: number;
            let selectedImagesSrc: string[] = ["", "", ""];

            // Get 3 random images using indexing
            for (let i: number = 0; i < 3; i++) {
                randomNumber = getRandomInt(0, allImagePaths.length - 1);
                selectedImagesSrc[i] = allImagePaths[randomNumber];
            }
            
            // Show each image
            let i = 0;
            for (const image of allImages) {
                if (!image) {
                    console.error("enableButtonBehavior() >> Image src is invalid");
                    return;
                }

                image.src = selectedImagesSrc[i];
                i++;
            }
        }, 50, 5000);
    });
}

export function checkMatchingImages(): boolean {
    const image1 = document.getElementById("slot1-image") as HTMLImageElement;
    const image2 = document.getElementById("slot2-image") as HTMLImageElement;
    const image3 = document.getElementById("slot3-image") as HTMLImageElement;

    if (!image1 || !image2 || !image3) {
        console.error("checkMatchingImages() >> One or more image elements are missing.");
        return false;
    }

    const src1 = image1.src;
    const src2 = image2.src;
    const src3 = image3.src;

    return src1 === src2 && src2 === src3;
}
