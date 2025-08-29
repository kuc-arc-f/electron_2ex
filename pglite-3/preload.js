const { ipcRenderer, contextBridge } = require('electron');

contextBridge.exposeInMainWorld('mytest1api', {
  test1api: (a) => ipcRenderer.invoke('test-first-api', a),
});
contextBridge.exposeInMainWorld('myGetExternelApi', {
  getExternelApi: (a) => ipcRenderer.invoke('get-externel-api', a),
});

contextBridge.exposeInMainWorld('myPostExternelApi', {
  postExternelApi: (a, item) => ipcRenderer.invoke('post-externel-api', a, item),
});

contextBridge.exposeInMainWorld('electronAPI', {
  readJsonFile: (filePath) => ipcRenderer.invoke('read-json-file', filePath),
});
contextBridge.exposeInMainWorld('myGetTemplateFile', {
  getTemplateFile: (a) => ipcRenderer.invoke('get-template-file', a),
});
contextBridge.exposeInMainWorld('myGetSysParams', {
  getSysParams: () => ipcRenderer.invoke('get-sys-params'),
});

contextBridge.exposeInMainWorld('myGetGitCountList', {
  GetGitCountList: (a) => ipcRenderer.invoke('get-git-count-list', a),
});

contextBridge.exposeInMainWorld('myPostTodoList', {
  postTodoList: (a) => ipcRenderer.invoke('post-todo-list', a),
});
contextBridge.exposeInMainWorld('myPostTodoCreate', {
  postTodoCreate: (a) => ipcRenderer.invoke('post-todo-create', a),
});
contextBridge.exposeInMainWorld('myPostTodoDelete', {
  postTodoDelete: (a) => ipcRenderer.invoke('post-todo-delete', a),
});
contextBridge.exposeInMainWorld('myPostTodoUpdate', {
  postTodoUpdate: (a) => ipcRenderer.invoke('post-todo-update', a),
});

contextBridge.exposeInMainWorld('myPostPlanList', {
  postPlanList: (a) => ipcRenderer.invoke('post-plan-list', a),
});
contextBridge.exposeInMainWorld('myPostPlanCreate', {
  postPlanCreate: (a) => ipcRenderer.invoke('post-plan-create', a),
});
contextBridge.exposeInMainWorld('myPostPlanDelete', {
  postPlanDelete: (a) => ipcRenderer.invoke('post-plan-delete', a),
});
contextBridge.exposeInMainWorld('myPostPlanUpdate', {
  postPlanUpdate: (a) => ipcRenderer.invoke('post-plan-update', a),
});

