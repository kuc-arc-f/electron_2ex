const { PGlite } = require('@electric-sql/pglite');
const { drizzle } = require('drizzle-orm/pglite');
const { eq , sql } = require('drizzle-orm');
const { plan } = require("./schema");

const planModule = {
  hello: function(){
   return "hello";
  },

  list: async function(data_path, item){
    const retObj = {ret: 500, data: null};
    const db = drizzle(data_path);
    try {
      const result = await db.execute(sql`SELECT * from plan
      WHERE 
      (
      p_date >= ${item.start}
      AND p_date < ${item.end}
      )
      AND user_id = 1    
      ORDER BY created_at DESC      
      ;
        `);
      //console.log(result);
      retObj.ret = 200;
      retObj.data = result.rows;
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
      const new_p_date = new Date(item.p_date);
      const target = { 
        user_id: item.user_id,
        content: item.content, 
        p_date: new_p_date 
      }
      console.log(item);
      await db.insert(plan).values(target);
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
      .delete(plan)
      .where(eq(plan.id, item.id));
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
        .update(plan)
        .set({ content: item.content })
        .where(eq(plan.id, item.id));
      retObj.ret = 200;
      retObj.data = null;
      return retObj;
    } catch (error) {
      console.error(error);
      return retObj;
    }

  },
}
module.exports = planModule;
