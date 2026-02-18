import 'dotenv/config';

let query1 = `{
  boards (limit:5) {
    name 
    id
  } 
}`;

let query = `{
  boards (ids:5503319165){
    items_page(limit:3){
      cursor
      items{
        column_values{
          text
          column{
            title
          }
        }
      }
    }
  }
}`

const resp = fetch("https://api.monday.com/v2", {
  method: 'post',
  headers: {
    'Content-Type' : 'application/json',
    'Authorization' : process.env.MONDAY_API_KEY, 
    'API-Version' : process.env.API_VERSION
  },
  body: JSON.stringify({
    'query': query
  })
})
  .then(res=>res.json())
  .catch(err => console.error(err));

const board = resp.data.boards[0];
const cursor = board.items_page.cursor;
console.log("cursor:", cursor);

// Extract "DAS Number" for each line
const dasNumber = board.items_page.items.map(item =>{
  const dasColumn = item.column_values.find(col => col.column.title === "DAS Number");
  return dasColumn ? dasColumn.text : null;
});

