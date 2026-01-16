import React from "react";
import { createRoot } from "react-dom/client";
import addOnUISdk, { RuntimeType } from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
import App from "./components/App";

// Import Spectrum Web Components theme modules
import "@spectrum-web-components/theme/express/scale-medium.js";
import "@spectrum-web-components/theme/express/theme-light.js";

// Ensure runtime.ready() is called exactly once before mounting React
addOnUISdk.ready
    .then(async () => {
        const { runtime } = addOnUISdk.instance;
        
        // Get document sandbox proxy if available
        let sandboxProxy = null;
        try {
            if (runtime.apiProxy) {
                sandboxProxy = await runtime.apiProxy(RuntimeType.documentSandbox);
            }
        } catch (error) {
            console.warn("Think Post: Document sandbox not available:", error);
        }

        // Get root container
        const container = document.getElementById("root");
        if (!container) {
            throw new Error("Root element not found for Think Post add-on");
        }

        // Create React root and render
        const root = createRoot(container);
        root.render(
            <React.StrictMode>
                <App addOnUISdk={addOnUISdk} sandboxProxy={sandboxProxy} />
            </React.StrictMode>
        );
    })
    .catch((error) => {
        console.error("Think Post: Failed to initialize add-on SDK:", error);
        const container = document.getElementById("root");
        if (container) {
            container.innerHTML = `
                <div style="padding: 24px; color: red;">
                    <h2>Error Initializing Think Post</h2>
                    <p>Failed to connect to Adobe Express. Please refresh the page.</p>
                    <p>Error: ${error.message}</p>
                </div>
            `;
        }
    });
