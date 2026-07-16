const BASE_URL = 'http://localhost:8080';

// タスク一覧取得
async function getTasks() {
  const response = await fetch(`${BASE_URL}/tasks`);
  if (!response.ok) throw new Error('タスク一覧の取得に失敗しました');
  return await response.json();
}

// タスク詳細取得
async function getTaskById(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`);
  if (!response.ok) throw new Error('タスクの取得に失敗しました');
  return await response.json();
}

// タスク登録
async function createTask(task) {
  const response = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
  if (!response.ok) throw new Error('タスクの登録に失敗しました');
  return await response.json();
}

// タスク更新
async function updateTaskById(id, task) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  });
  if (!response.ok) throw new Error('タスクの更新に失敗しました');
  return await response.json();
}

// タスク削除
async function deleteTaskById(id) {
  const response = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('タスクの削除に失敗しました');
}