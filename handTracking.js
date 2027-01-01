import {
    HandLandmarker,
    FilesetResolver
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest";

export async function startHandTracking(video) {

    if (!video) {
        console.error("camera video is not found ;( ");
        return;
    }

    const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
    );

    const handLandmarker = await HandLandmarker.createFromOptions(
        vision,
        {
            baseOptions: {
                modelAssetPath: "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
                delegate: "GPU"
            },

            runningMode: "VIDEO",
            numHands: 2
        }
    );

    function detectHands() {
        const results = handLandmarker.detectForVideo(
            video, performance.now()
        );

        console.log(results);

        requestAnimationFrame(detectHands);
    }

    detectHands();

    return handLandmarker;

}