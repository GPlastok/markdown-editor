import type { Note } from "../types";
import notes from "../assets/notes.json" with { type: "json" };
import { marked, Marked } from "marked";

marked.setOptions({
  breaks: true,
  gfm: true,
});

console.log("hello from index.ts");

import.meta.hot.accept();
// WTF is this?

const allNotes: Note[] = notes;

let loadedNote: Note | undefined;

const note0Body: string = allNotes[0]?.body ?? "";

const markedHtmlTest = marked.parse(note0Body);
// console.log(markedHtmlTest);

// console.log(markedHtmlTest);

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

const editorRawPane = document.querySelector(
  ".editor-raw-pane",
) as HTMLDivElement;

//-------EVENTS-----------------------------

// Toggle Sidebar
btnMenu.addEventListener("click", () =>
  appRoot.classList.toggle("sidebar-open"),
);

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
  editorRawPane.replaceChildren();
  const noteTitleSpanEl = document.createElement("span");
  const noteBodyPEl = document.createElement("p");
  const noteAuthorSpanEl = document.createElement("span");

  noteTitleSpanEl.className = "note-title";
  noteTitleSpanEl.textContent = note.title;
  noteBodyPEl.className = "note-body";
  noteAuthorSpanEl.className = "note-author-in-editor";
  noteAuthorSpanEl.textContent = note.owner.name;

  // noteBodyPEl.textContent = note.body;

  // TODO:

  // 1 add class name to all md .md
  // 2 document.getElementsByClassName(.md);  (arraylike collection)
  // 3 convert to array
  // 4 [].filter(el => el.parentElement === theParentWeWant);
  // 5 marked.parse(foundElement.textContent)

  renderedViewPane.appendChild(noteTitleSpanEl);
  renderedViewPane.appendChild(noteAuthorSpanEl);
  renderedViewPane.appendChild(noteBodyPEl);

  editorRawPane.appendChild(noteTitleSpanEl.cloneNode(true));
  editorRawPane.appendChild(noteAuthorSpanEl.cloneNode(true));
  // editorRawPane.appendChild(noteBodyPEl.cloneNode(true));

  const rawNoteBodyPEl = noteBodyPEl.cloneNode(true) as HTMLParagraphElement;
  rawNoteBodyPEl.classList.add(".raw-md-body");

  noteBodyPEl.innerHTML =
    noteBodyPEl.parentElement === renderedViewPane
      ? (marked.parse(note.body) as string)
      : "";

  rawNoteBodyPEl.textContent = note.body as string;
  editorRawPane.appendChild(rawNoteBodyPEl);

  console.log(rawNoteBodyPEl.textContent);

  loadedNote = note;
}

editorRawPane.addEventListener("input", function (event: InputEvent): void {
  const target = event.target as HTMLElement;
  // const text = target.textContent;
  const htmlContent = target.innerHTML;
  console.log(htmlContent);

  renderedViewPane.innerHTML = marked.parse(htmlContent) as string;
});
