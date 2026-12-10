



import { checkMatchingImages, enableButtonBehavior } from "./ts/gambling-rig";

async function main()
{ 
    enableButtonBehavior();
    const isMatch = checkMatchingImages();
    console.log(`Are all 3 images matching: ${isMatch}`);
}

main();