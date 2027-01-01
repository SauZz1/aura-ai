
const agents = [
  {
    name: "AURA",
    role: "Главный координатор",
    icon: "🧠",
    description: "Управляет всей командой"
  },
  {
    name: "Developer",
    role: "Программист",
    icon: "💻",
    description: "Создаёт приложения и игры"
  },
  {
    name: "Researcher",
    role: "Исследователь",
    icon: "🔎",
    description: "Изучает информацию"
  },
  {
    name: "Designer",
    role: "Дизайнер",
    icon: "🎨",
    description: "Разрабатывает интерфейсы"
  },
  {
    name: "Tester",
    role: "Тестировщик",
    icon: "🛡️",
    description: "Проверяет качество"
  },
  {
    name: "Strategist",
    role: "Стратег",
    icon: "💡",
    description: "Составляет планы"
  },
  {
    name: "Archivist",
    role: "Архивариус",
    icon: "📚",
    description: "Организует историю проектов"
  }
];

const agentsContainer = document.getElementById("agents");
const taskInput = document.getElementById("task");
const sendButton = document.getElementById("send");
const result = document.getElementById("result");
const approvals = document.getElementById("approvals");

let pendingTasks = [];

function renderAgents() {
  agentsContainer.innerHTML = "";

  agents.forEach(agent => {
    const card = document.createElement("div");
    card.className = "agent";

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = agent.icon;

    const name = document.createElement("h3");
    name.textContent = agent.name;

    const description = document.createElement("p");
    description.textContent =
      agent.role + " — " + agent.description;

    card.append(emoji, name, description);
    agentsContainer.appendChild(card);
  });
}

function chooseAgents(task) {
  const value = task.toLowerCase();
  const selected = ["AURA", "Strategist"];

  if (/код|программ|игр|прилож|сайт|разработ/.test(value)) {
    selected.push("Developer");
  }

  if (/информац|найти|исслед|изучи|анализ/.test(value)) {
    selected.push("Researcher");
  }

  if (/дизайн|интерфейс|оформ|красив/.test(value)) {
    selected.push("Designer");
  }

  if (/проверь|тест|ошибк|исправ/.test(value)) {
    selected.push("Tester");
  }

  if (/сохрани|истори|архив|проект/.test(value)) {
    selected.push("Archivist");
  }

  return [...new Set(selected)];
}

function renderApprovals() {
  approvals.replaceChildren();

  if (pendingTasks.length === 0) {
    approvals.textContent = "Пока нет действий.";
    return;
  }

  pendingTasks.forEach(item => {
    const card = document.createElement("div");
    card.className = "agent";

    const title = document.createElement("h3");
    title.textContent = "📋 " + item.task;

    const description = document.createElement("p");
    description.textContent =
      "Предлагаемые специалисты: " + item.team.join(", ");

    const button = document.createElement("button");
    button.textContent = "Подтвердить план";

    button.addEventListener("click", () => {
      item.status = "Подтверждено";
      button.disabled = true;
      button.textContent = "✓ План подтверждён";

      description.textContent =
        "Статус: план подтверждён. Реальное выполнение пока не подключено.";
    });

    card.append(title, description, button);
    approvals.appendChild(card);
  });
}

function createTask() {
  const task = taskInput.value.trim();

  if (!task) {
    result.textContent = "Сначала напиши задачу.";
    return;
  }

  const team = chooseAgents(task);

  const item = {
    task,
    team,
    status: "Ожидает подтверждения"
  };

  pendingTasks.push(item);

  result.textContent =
    "AURA подготовила предварительный план. " +
    "Выбраны специалисты: " + team.join(", ") +
    ". Проверь план и подтверди его ниже.";

  renderApprovals();
  taskInput.value = "";
}

sendButton.addEventListener("click", createTask);

renderAgents();
renderApprovals();
