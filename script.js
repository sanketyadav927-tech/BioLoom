const generateBtn = document.getElementById("generateBtn");
const results = document.getElementById("results");

generateBtn.addEventListener("click", generateBios);

async function generateBios() {

    const name = document.getElementById("name").value.trim();
    const profession = document.getElementById("profession").value.trim();
    const interests = document.getElementById("interests").value.trim();
    const keywords = document.getElementById("keywords").value.trim();
    const style = document.getElementById("style").value;
    const emoji = document.getElementById("emoji").checked;

    if (!profession) {
        alert("Please enter your profession or niche.");
        return;
    }

    results.innerHTML = `
        <div class="bio-card">
            ✨ Generating amazing bios...
        </div>
    `;

    const userPrompt = `
Generate EXACTLY 10 Instagram bios.

Name: ${name || "Not provided"}

Profession: ${profession}

Interests: ${interests}

Keywords: ${keywords}

Style: ${style}

Include Emojis: ${emoji ? "Yes" : "No"}

IMPORTANT

• Generate ONLY plain text.
• Do NOT use Unicode fonts.
• Number them from 1 to 10.
• Return only the bios.
`;

    try {

        const response = await fetch(
            "https://models.github.ai/inference/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${GITHUB_TOKEN}`
                },
                body: JSON.stringify({
                    model: MODEL,
                    messages: [
                        {
                            role: "system",
                            content: SYSTEM_PROMPT
                        },
                        {
                            role: "user",
                            content: userPrompt
                        }
                    ],
                    temperature: 0.9
                })
            }
        );

        if (!response.ok) {

            const error = await response.text();

            throw new Error(error);

        }

        const data = await response.json();

        const output = data.choices[0].message.content;

        displayResults(output);

    }

    catch (err) {

        console.error(err);

        results.innerHTML = `
            <div class="bio-card">
                ❌ ${err.message}
            </div>
        `;

    }

}

function displayResults(text) {

    results.innerHTML = "";

    let bios = text
        .split(/\n(?=\d+\.)/)
        .filter(bio => bio.trim() !== "");

    if (bios.length === 0) {
        bios = text.split("\n").filter(bio => bio.trim() !== "");
    }

    const styledBios = styleGeneratedBios(bios);

    styledBios.forEach((bio, index) => {

        const card = document.createElement("div");

        card.className = "bio-card";

        const heading = document.createElement("h3");

        heading.textContent = `✨ Style ${index + 1}`;

        const content = document.createElement("p");

        content.textContent = bio.replace(/^\d+\.\s*/, "");

        const copyBtn = document.createElement("button");

        copyBtn.textContent = "📋 Copy";

        copyBtn.onclick = () => {

            navigator.clipboard.writeText(
                bio.replace(/^\d+\.\s*/, "")
            );

            copyBtn.textContent = "✅ Copied";

            setTimeout(() => {

                copyBtn.textContent = "📋 Copy";

            }, 1500);

        };

        card.appendChild(heading);
        card.appendChild(content);
        card.appendChild(copyBtn);

        results.appendChild(card);

    });

}