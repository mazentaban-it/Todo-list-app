      let todos = JSON.parse(localStorage.getItem("todos")) || [];

      const add = () => {
        const title = document.getElementById("title").value;
        const desc = document.getElementById("desc").value;

        if (title.trim() === "") {
          return;
        }

        todos.push({ title, desc, status: false });

        document.getElementById("title").value = "";
        document.getElementById("desc").value = "";

        localStorage.setItem("todos", JSON.stringify(todos));
        render();
      };

      const remove = (index) => {
        todos.splice(index, 1);
        localStorage.setItem("todos", JSON.stringify(todos));
        render();
      };

      function toggleStatus(index) {
        todos[index].status = !todos[index].status;
        localStorage.setItem("todos", JSON.stringify(todos));
        render();
      }

      function render() {
        const list = document.getElementById("list");

        list.innerHTML = "";
        todos.forEach((todo, i) => {
          const originalIndex = todos.indexOf(todo);

          const li = document.createElement("li");
          const contentDiv = document.createElement("div");
          contentDiv.classList.add("todo-content");

          const span = document.createElement("span");
          const del = document.createElement("button");

          span.textContent = todo.title;
          del.textContent = "delete";

          contentDiv.appendChild(span);

          if (todo.desc) {
            const descSpan = document.createElement("span");
            descSpan.classList.add("todo-desc");
            descSpan.textContent = todo.desc;
            contentDiv.appendChild(descSpan);
          }

          contentDiv.onclick = () => toggleStatus(originalIndex);
          del.onclick = () => remove(originalIndex);

          if (todo.status) contentDiv.classList.add("done");

          li.appendChild(contentDiv);
          li.appendChild(del);

          list.appendChild(li);
        });
      }

      render();