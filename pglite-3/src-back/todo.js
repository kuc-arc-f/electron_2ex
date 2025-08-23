const { PGlite } = require('@electric-sql/pglite');

const todoModule = {
  hello: function(){
   return "hello";
  },

  list: async function(data_path){
    const retObj = {ret: 500, data: null};
    const db = new PGlite(data_path);
    try {
      const ret = await db.query(`
        SELECT * from todo ORDER BY id DESC;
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
  },

  create: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = new PGlite(data_path);
    try {
      console.log(item);
      await db.exec(`
      INSERT INTO todo (title) VALUES ('${item.title}');
      `);
      db.close();
      retObj.ret = 200;
      retObj.data = ret.rows;
      return retObj;
    } catch (error) {
      db.close();
      console.error(error);
      return retObj;
    }

  },

  delete: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = new PGlite(data_path);
    try {
      console.log(item);
      await db.exec(`
      DELETE FROM todo WHERE id = ${item.id};
      `);
      db.close();
      retObj.ret = 200;
      retObj.data = ret.rows;
      return retObj;
    } catch (error) {
      db.close();
      console.error(error);
      return retObj;
    }

  },

  update: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = new PGlite(data_path);
    try {
      console.log(item);
      await db.exec(`
      UPDATE todo SET title = '${item.title}' WHERE id = ${item.id};
      `);
      db.close();
      retObj.ret = 200;
      retObj.data = ret.rows;
      return retObj;
    } catch (error) {
      db.close();
      console.error(error);
      return retObj;
    }

  },
}
module.exports = todoModule;