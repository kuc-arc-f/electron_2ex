const { PGlite } = require('@electric-sql/pglite');
const { drizzle } = require('drizzle-orm/pglite');
const { eq } = require('drizzle-orm');
const { todo } = require("./schema");

const todoModule = {
  hello: function(){
   return "hello";
  },

  list: async function(data_path){
    const retObj = {ret: 500, data: null};
    const db = drizzle(data_path);
    try {
      const result = await db.select().from(todo);
      //console.log(result);
      retObj.ret = 200;
      retObj.data = result;
      return retObj;
    } catch (error) {
      console.error(error);
      console.error("エラーが発生しました:", error.message);
      return retObj;
    } 
  },

  create: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = drizzle(data_path);
    try {
      console.log(item);
      await db.insert(todo).values(item);
      retObj.ret = 200;
      retObj.data = {};
      return retObj;
    } catch (error) {
      console.error(error);
      return retObj;
    }

  },

  delete: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = drizzle(data_path);
    try {
      console.log(item);
      const deleteItem = await db
      .delete(todo)
      .where(eq(todo.id, item.id));
      retObj.ret = 200;
      retObj.data = null;
      return retObj;
    } catch (error) {
      console.error(error);
      return retObj;
    }

  },

  update: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = drizzle(data_path);
    try {
      console.log(item);
      const updateItem = await db
        .update(todo)
        .set({ title: item.title })
        .where(eq(todo.id, item.id));
      retObj.ret = 200;
      retObj.data = null;
      return retObj;
    } catch (error) {
      console.error(error);
      return retObj;
    }

  },
}
module.exports = todoModule;