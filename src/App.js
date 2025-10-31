import { useState } from "react";
import AddQuest from "./Components/AddQuest.js";
import QuestsList from "./Components/QuestList.js";



function App() {
  const localQuests = JSON.parse(window.localStorage.getItem("quests")) || [];
  const [quest, setQuests] = useState([]);

  function saveEditQuest(quest, title) {
    let auxQuests = quest;
    const editedQuest = {
      id: quest.id,
      title: title || quest.status,
      created_at: quest.created_at,
    };

    const findQuestPosition = auxQuests.findIndex(
      (quest) => quest.id === editedQuest.id
    );

    auxQuests.splice(findQuestPosition, 1, editedQuest);

    localStorage.setItem("quests", JSON.stringify(auxQuests));

    getQuests();
  }

  function saveConcludedQuest(quest) {   
  let auxQuests = quest;
    const editedQuest = {
      id: quest.id,
      title: quest.title,
      status: "concluído",
      created_at: quest.created_at,
    }

    const findQuestPosition = auxQuests.findIndex(
      (quest) => quest.id === editedQuest.id
    );

    auxQuests.splice(findQuestPosition, 1, editedQuest);

    localStorage.setItem("quests", JSON.stringify(auxQuests));

    getQuests();
  }

  function saveAddQuest(title) {
    let auxQuests = quest;
    let id = 0;
    if (auxQuests.length) {

      id = auxQuests[auxQuests.length - 1].id;
    }
    id++;

    const createdQuest = {
      id: id,
      title: title,
      status: "aberto",
      created_at: new Date(Date.now()).toUTCString(),
    };

    auxQuests.push(createdQuest);
    localStorage.setItem("quests", JSON.stringify(auxQuests));
    getQuests();
  }

  function getQuests() {
    setQuests(JSON.parse(window.localStorage.getItem("quests")))
  }

  return <div className="flex h-screen justify-center items-center">
    <div className="card w-[80%] lg:w-[50%] h-[70%] shadow-md rounded-sm transform ease-out
    duration-300 items-center p-10 gap-5">
      <h1 className="text-5xl font-work font-bold w-fit text-center">
        Quests to do
      </h1>
      <AddQuest saveAddQuest={saveAddQuest} />
      <QuestsList 
        quests={quest} 
        saveEditQuest={saveEditQuest}
        saveConcludedQuest={saveConcludedQuest}
      />
    </div>
  </div>;
}


export default App;