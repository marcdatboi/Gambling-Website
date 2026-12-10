



export function getAllImages() {
    const imagePaths: string[] = [
        // ADD THE IMAGE PATHS HERE
    ];
}

export function enableButtonBehavior() {
    const button = document.getElementById("start-button");
    if (!button) {
        console.error("enableButtonBehavior() >> button id is undefined.");
        return;
    }

    button.addEventListener('click', () => {
        const allImages = getAllImages();
        
    });
}