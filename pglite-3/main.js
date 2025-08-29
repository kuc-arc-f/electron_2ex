
const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path')
const fs = require('fs');
const fsPromises = require('fs').promises;
const { PGlite } = require('@electric-sql/pglite');
const todoModule = require('./src-back/todo');
const planModule = require('./src-back/plan');

require('dotenv').config({ path: path.join(__dirname, '.env') });

console.log("VITE_API_URL=", process.env.VITE_API_URL);
console.log("DATA_DIR=", process.env.DATA_DIR);

function createWindow () {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      preload: path.join(__dirname, 'preload.js')
    }
  })
  //handle
  ipcMain.handle('test-first-api', async (_e, _arg) => {
    console.log("#test-first-api");
    console.log("Arguments received:", _arg); // 引数を確認
    return "ret.test-first-api: " + _arg;
  });

  ipcMain.handle('get-externel-api', async (_e, path) => {
    //console.log("#test-first-api");
    const retObj = {ret: 500 , data: null};
    console.log("get-externel-api.url=", path); // 引数を確認
    try {
      const url = process.env.VITE_API_URL + path;
      const response = await fetch(url); // GETリクエストを送信
      if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const text = await response.text();
      console.log(text);
      retObj.ret = 200;
      retObj.data = text;
      return retObj;
    } catch (error) {
      console.error(error);
      console.error("エラーが発生しました:", error.message);
      return retObj;
    }
  });

  ipcMain.handle('post-externel-api', async (_e, path, item) => {
    const retObj = {ret: 500, data: null};
    console.log("post-externel-api.url=", path); // 引数を確認
    try {
      item.api_key = process.env.VITE_API_KEY;
      const body = JSON.stringify(item);	
      const url = process.env.VITE_API_URL + path;	
      const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},      
        body: body
      });
      const json = await response.json()
      retObj.ret = 200;
      retObj.data = json;
      return retObj;
    } catch (error) {
      console.error(error);
      console.error("エラーが発生しました:", error.message);
      return retObj;
    }
  });

  ipcMain.handle('get-git-count-list', async (_e, _arg) => {
    const retObj = {ret: 500, data: null};
    const db = new PGlite(process.env.DATA_DIR);
    try {
      const ret = await db.query(`
        SELECT 
        repo_count.id, 
        repo_count.count,
        repo_count.uniques,
        repo_count.repo_id,
        repo.name as repo_name
        FROM repo_count
        LEFT OUTER JOIN repo 
        ON repo.id = repo_count.repo_id
        ORDER BY repo_count.count DESC
        LIMIT 200;
      `)
      console.log(ret.rows)
      db.close();

      retObj.ret = 200;
      retObj.data = ret.rows;
      return retObj;
    } catch (error) {
      db.close();
      console.error(error);
      console.error("エラーが発生しました:", error.message);
      return retObj;
    }
  });

  ipcMain.handle('post-todo-list', async (_e, _arg) => {
    const ret = todoModule.list(process.env.DATA_DIR);
    return ret;
  });

  ipcMain.handle('post-todo-create', async (_e, item) => {
    const ret = todoModule.create(process.env.DATA_DIR, item);
    return ret;
  });

  ipcMain.handle('post-todo-delete', async (_e, item) => {
    const ret = todoModule.delete(process.env.DATA_DIR, item);
    return ret;
  });

  ipcMain.handle('post-todo-update', async (_e, item) => {
    const ret = todoModule.update(process.env.DATA_DIR, item);
    return ret;
  });

  ipcMain.handle('post-plan-list', async (_e, item) => {
    const ret = planModule.list(process.env.DATA_DIR, item);
    return ret;
  });
  ipcMain.handle('post-plan-create', async (_e, item) => {
    const ret = planModule.create(process.env.DATA_DIR, item);
    return ret;
  });
  ipcMain.handle('post-plan-delete', async (_e, item) => {
    const ret = planModule.delete(process.env.DATA_DIR, item);
    return ret;
  });
  ipcMain.handle('post-plan-update', async (_e, item) => {
    const ret = planModule.update(process.env.DATA_DIR, item);
    return ret;
  });

  // ファイルを読み取るIPCハンドラ
  ipcMain.handle('read-json-file', async (event, filePath) => {
    return new Promise((resolve, reject) => {
      const targetPath = path.join(__dirname, filePath);
      console.log("targetPath=", targetPath);
      fs.readFile(targetPath, 'utf-8', (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      });
    });    
  });

  ipcMain.handle('get-template-file', async (event, filePath) => {
    try{
      const targetPath = path.join(__dirname, filePath);
      console.log("targetPath=", targetPath);
      // ファイルを非同期的に読み込む
      const fileBuffer = await fsPromises.readFile(targetPath);
        // Buffer を ArrayBuffer に変換
        const arrayBuffer = fileBuffer.buffer.slice(fileBuffer.byteOffset, fileBuffer.byteOffset + fileBuffer.byteLength);
        return arrayBuffer;
      }catch(e){
        console.error(e);
        return null;
      }
  });

  ipcMain.handle('get-sys-params', async (_e) => {
    //console.log("#test-first-api");
    const retObj = {
      VITE_API_URL: process.env.VITE_API_URL,
      VITE_API_KEY: process.env.VITE_API_KEY,
    };
    return retObj;
  });

  win.loadFile('index.html')
}


app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})