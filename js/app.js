const WHATSAPP_NUMBER = "569XXXXXXXX";
const productGrid = document.querySelector("#product-grid");
const emptyMessage = document.querySelector("#empty-message");
const categoryButtons = document.querySelectorAll("[data-category]");
const currentYear = document.querySelector("#current-year");
const currency = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0
});

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image-wrap";

  const image = document.createElement("img");
  image.className = "product-image";
  image.src = product.imagen || "./assets/img/producto-placeholder.svg";
  image.alt = `Imagen referencial de ${product.nombre}`;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.src = "./assets/img/producto-placeholder.svg";
  }, { once: true });
  imageWrap.append(image);

  const content = document.createElement("div");
  content.className = "product-content";

  const category = document.createElement("p");
  category.className = "product-category";
  category.textContent = product.categoria;

  const name = document.createElement("h3");
  name.className = "product-name";
  name.textContent = product.nombre;

  const format = document.createElement("p");
  format.className = "product-format";
  format.textContent = product.formato;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.descripcion;

  const bottom = document.createElement("div");
  bottom.className = "product-bottom";

  const details = document.createElement("div");
  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = currency.format(product.precio);

  const stock = document.createElement("p");
  stock.className = "product-stock";
  const available = Number(product.stock) > 0;
  stock.textContent = available ? `Stock: ${product.stock}` : "Agotado por ahora";
  details.append(price, stock);

  const orderLink = document.createElement("a");
  orderLink.className = "button product-order";
  orderLink.href = whatsappUrl(
    `Hola, quiero pedir ${product.nombre} (${product.formato}) por ${currency.format(product.precio)}.`
  );
  orderLink.target = "_blank";
  orderLink.rel = "noopener noreferrer";
  orderLink.textContent = available ? "Pedir por WhatsApp" : "Consultar stock";

  bottom.append(details, orderLink);
  content.append(category, name, format, description, bottom);
  card.append(imageWrap, content);

  return card;
}

function renderProducts(category = "todos") {
  const matchingProducts = window.productos.filter((product) => (
    category === "todos" || product.categoria === category
  ));

  productGrid.replaceChildren(...matchingProducts.map(createProductCard));
  emptyMessage.hidden = matchingProducts.length > 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    categoryButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-active", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });
    renderProducts(category);
  });
});

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  link.href = whatsappUrl("Hola, quiero consultar por sus productos naturales.");
});

currentYear.textContent = new Date().getFullYear();
renderProducts();
