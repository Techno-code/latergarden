export function setupPhoto(form, error) {
  const fileInput = form.querySelector("#file");
  const preview = form.querySelector("#preview");
  const photo = { data: "", loading: false };

  form.querySelector("#addphoto").onclick = () => fileInput.click();
  fileInput.onchange = async () => {
    const file = fileInput.files[0];
    if (!file) return;

    photo.loading = true;
    try {
      const image = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 1000 / Math.max(image.width, image.height));
      canvas.width = Math.max(1, image.width * scale);
      canvas.height = Math.max(1, image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      photo.data = canvas.toDataURL("image/jpeg", 0.76);
      preview.src = photo.data;
      preview.hidden = false;
      error.textContent = "";
    } catch {
      error.textContent = "Choose a supported image such as a JPEG or PNG.";
    } finally {
      photo.loading = false;
    }
  };

  return photo;
}
