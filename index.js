import 'dotenv/config';

let query1 = `{
  boards (limit:5) {
    name 
    id
  } 
}`;

let query = `{
  boards (ids:5503319165){
    name
    id
    items_page{
      items{
        name
          column_values{
            id
            text
          }
        }
      }
    }
}`

fetch("https://api.monday.com/v2", {
  method: 'post',
  headers: {
    'Content-Type' : 'application/json',
    'Authorization' : process.env.MONDAY_API_KEY 
  },
  body: JSON.stringify({
    'query': query
  })
})
  .then(res=>res.json())
  .then(res=>console.log(JSON.stringify(res, null, 2)));
