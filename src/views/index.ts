import type { Note } from "../types";
import notes from "../assets/notes.json" with { type: "json" };

console.log("hello from index.ts");

// if (import.meta.hot) {
//   import.meta.hot.accept();
// }
import.meta.hot.accept();
// WTF is this?
// Bun HMR Runtime:1 [Bun] Hot update was not accepted because it or its importers do not call `import.meta.hot.accept`. To prevent full page reloads, call `import.meta.hot.accept` in one of the following files to handle the update:

// Module "src/views/index.ts" is not accepted by src/views/index.html,

// import.meta.hot.accept();

const allNotes: Note[] = notes;

console.log("hellooooo");

//-------ELEMENTS-----------------------------

const btnMenu = document.getElementById(
  "sidebar-toggle-btn",
) as HTMLButtonElement;

const appRoot = document.getElementById("app-root") as HTMLDivElement;

const sidebar = document.querySelector(".sidebar") as HTMLElement;

const notesList = document.querySelector(".notes-list") as HTMLUListElement;

const renderedViewPane = document.querySelector(
  ".rendered-view-pane",
) as HTMLDivElement;

//-------EVENTS-----------------------------

// Toggle Sidebar
btnMenu.addEventListener("click", () =>
  appRoot.classList.toggle("sidebar-open"),
);

// -------------------------------------------
// btnAddTodo.addEventListener(
//   "click",
//   function (this: HTMLButtonElement, event: Event) {
//     // const listElement = document.createElement("li");
//     const btnDeleteListEl = document.createElement("button");
//     // const itemDoneCheckbox = document.createElement("input");

//     // const doneCheckLabelEl = document.createElement("label");
//     // doneCheckLabelEl.htmlFor = "doneCheckbox"; // Links label to checkbox

//     // itemDoneCheckbox.type = "checkbox";
//     // itemDoneCheckbox.value = "done";
//     // itemDoneCheckbox.id = "doneCheckbox";

//     const todoTextSpan = document.createElement("span");
//     todoTextSpan.className = "todo-title";
//     todoTextSpan.textContent = todoInputEl.value;

//     // Then place it at the beginning of the list element
//     listElement.appendChild(todoTextSpan);

//     btnDeleteListEl.textContent = "Delete";
//     btnDeleteListEl.classList.add("deleteTodoEl");
//     todoList.appendChild(listElement);
//     listElement.appendChild(itemDoneCheckbox);
//     doneCheckLabelEl.appendChild(document.createTextNode("Mark Task Complete"));
//     listElement.appendChild(doneCheckLabelEl);
//     listElement.appendChild(btnDeleteListEl);
//     todoInputEl.value = "";
//   },
// );

// todoList.addEventListener(
//   "click",
//   function (this: HTMLUListElement, event: MouseEvent) {
//     const target = event.target as Element;
//     if (target instanceof Element) {
//       if (target.matches(".deleteTodoEl")) {
//         console.log(target.parentElement);
//         target.parentElement?.remove();
//         // console.log("delete clicked");
//       }
//     }
//   },
// );

// todoList.addEventListener(
//   "change",
//   function (this: HTMLUListElement, event: Event) {
//     const target = event.target;
//     if (target instanceof HTMLInputElement) {
//       if (target.type === "checkbox") {
//         const listItem = target.closest("li");
//         if (listItem) {
//           const todoTitleEl = listItem.querySelector(
//             ".todo-title",
//           ) as HTMLElement;
//           if (target.checked) {
//             todoTitleEl.style.textDecoration = "line-through";
//           }
//         }
//       }
//     }
//   },
// );

// console.log(notes);
// ----------------------------------------

allNotes.forEach((note) => {
  const listItem: HTMLLIElement = document.createElement("li");
  const btnDeleteListEl = document.createElement("button");

  const noteTitleSpanEl = document.createElement("span");
  noteTitleSpanEl.className = "note-title";

  noteTitleSpanEl.textContent = note.title;

  listItem.appendChild(noteTitleSpanEl);
  listItem.classList.add("list-item");
  notesList.appendChild(listItem);
  listItem.addEventListener("click", () => loadNote(note));
});

// console.log("hello noch");

// function appendNoteListItem(

function loadNote(note: Note): void {
  console.log(renderedViewPane);
  renderedViewPane.replaceChildren();
  const noteTitleSpanEl = document.createElement("span");
  const noteBodyPEl = document.createElement("p");
  const noteAuthorSpanEl = document.createElement("span");

  noteTitleSpanEl.className = "note-title";
  noteTitleSpanEl.textContent = note.title;
  noteBodyPEl.className = "note-body";
  noteAuthorSpanEl.className = "note-author-in-editor";
  noteAuthorSpanEl.textContent = note.owner.name;
  noteBodyPEl.textContent = note.body;

  renderedViewPane.appendChild(noteTitleSpanEl);
  renderedViewPane.appendChild(noteAuthorSpanEl);
  renderedViewPane.appendChild(noteBodyPEl);
}

// const observer = new MutationObserver()
