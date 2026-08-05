// kouventa me dima
// function load note

// from parsed create an array with seperate lines. then process this array. Distinguish between the elements

// dima would try to implement it himself

// find a way to know what is what

// search what happens with /n/

// an kathe grammi einai input?
// an kano render sto raw kathe grammi ksexorista???

// I an kano neo input elmenment kathe fora pou patao enter

// isos: na mazepso ola ta input, na valo br se kathen kai meta ola mazi ston parser???

import type { Note } from "../types";
import notes from "../assets/notes.json" with { type: "json" };
import { marked, Marked } from "marked";

import TurndownService from "turndown";

marked.setOptions({
  breaks: true,
  gfm: true,
});

const turndownService = new TurndownService({
  headingStyle: "atx",
  bulletListMarker: "-",
  emDelimiter: "*",
  strongDelimiter: "**",
  codeBlockStyle: "fenced",
  br: "",
});

// turndownService.addRule("singleNewlineBlocks", {
//   filter: ["p", "div"],
//   replacement: (content) => "\n" + content + "\n",
// });

console.log("hello from index.ts");

if (import.meta.hot) {
  import.meta.hot.accept();
}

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

function loadNote(note: Note): void {
  console.log(renderedViewPane);
  renderedViewPane.replaceChildren();
  editorRawPane.replaceChildren();
  // const noteTitleSpanEl = document.createElement("span");
  const noteBodyPEl = document.createElement("p");
  // const noteAuthorSpanEl = document.createElement("span");

  // noteTitleSpanEl.className = "note-title";
  // noteTitleSpanEl.textContent = note.title;
  noteBodyPEl.className = "note-body";
  // noteAuthorSpanEl.className = "note-author-in-editor";
  // noteAuthorSpanEl.textContent = note.owner.name;

  // noteBodyPEl.textContent = note.body;

  // TODO:

  // 1 add class name to all md .md
  // 2 document.getElementsByClassName(.md);  (arraylike collection)
  // 3 convert to array
  // 4 [].filter(el => el.parentElement === theParentWeWant);
  // 5 marked.parse(foundElement.textContent)

  renderedViewPane.appendChild(noteBodyPEl);

  const rawNoteBodyPEl = noteBodyPEl.cloneNode(true) as HTMLParagraphElement;
  rawNoteBodyPEl.classList.add("raw-md-body");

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

  const text = target.innerText; //now linebreaks work!!!
  renderedViewPane.innerHTML = marked.parse(text) as string;
});

renderedViewPane.addEventListener("input", function (event: InputEvent): void {
  const target = event.target as HTMLElement;
  const text = target.innerHTML;
  editorRawPane.innerText = turndownService.turndown(text);
});
