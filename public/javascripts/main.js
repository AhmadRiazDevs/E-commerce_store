const bgInput = document.querySelector('#bgcolor');
const panelInput = document.querySelector('#panelcolor');
const textInput = document.querySelector('#textcolor');
const preview = document.querySelector('#productPreview .preview-image');
const previewCard = document.querySelector('#productPreview');

if (bgInput && panelInput && textInput && preview && previewCard) {
    const updatePreview = () => {
        preview.style.backgroundColor = bgInput.value;
        previewCard.style.color = textInput.value;
        previewCard.style.backgroundColor = panelInput.value;
    };

    [bgInput, panelInput, textInput].forEach((input) => {
        input.addEventListener('input', updatePreview);
    });

    updatePreview();
}
