function includeHTML(id, file) {
  const element = document.getElementById(id);

  return fetch(file)
    .then(response => response.text())
    .then(data => {
      const temp = document.createElement("div");
      temp.innerHTML = data;

      // lấy script ra
      const scripts = temp.querySelectorAll("script");

      // render HTML trước (nhanh, không giật)
      element.innerHTML = temp.innerHTML;

      // chạy script sau khi render
      scripts.forEach(oldScript => {
        const newScript = document.createElement("script");

        if (oldScript.src) {
          // tránh load lại nhiều lần
          if (!document.querySelector(`script[src="${oldScript.src}"]`)) {
            newScript.src = oldScript.src;
            newScript.defer = true; // 🔥 giúp không block render
            document.body.appendChild(newScript);
          }
        } else {
          newScript.textContent = oldScript.textContent;
          document.body.appendChild(newScript);
        }
      });
    })
    .catch(err => console.error("Include error:", err));
}


// load song song
function includeAll() {
  return Promise.all([
    includeHTML("header", "../layout_manager/header.html"),
    includeHTML("sidebar", "../layout_manager/Sidebar.html"),
    includeHTML("footer", "../layout_manager/Footer.html"),
    includeHTML("scripts", "../layout_manager/scripts.html")
  ]);
}

// chạy
includeAll();