import 'dotenv/config';

const query1 = `{
  boards (ids:[5503319165]){
    items_page{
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
}`;

async function fetchMondayData(query){
  const response = await fetch("https://api.monday.com/v2", {
  method: 'post',
  headers: {
    'content-type' : 'application/json',
    'authorization' : process.env.MONDAY_API_KEY, 
    'api-version' : process.env.API_VERSION
  },
  body: JSON.stringify({
    'query': query
  })
});

  return response.json();
}

(async () => {
  try{
    
    const resp = await fetchMondayData(query1)   
    // Debug: log the full response to see what's being returned
    //console.log("Full response:", JSON.stringify(resp, null, 2));
    
    // Check if the response has the expected structure
    if (!resp.data || !resp.data.boards || resp.data.boards.length === 0) {
      console.error("No boards found in response");
      console.log("Response data:", resp.data);
      return;
    }

    const board = resp.data.boards[0];
    
    // Check if board has items_page
    if (!board.items_page) {
      console.error("No items_page found in board");
      console.log("Board data:", board);
      return;
    }
    
    const cursor = board.items_page.cursor;
    console.log("cursor:", cursor);

    // Check if items exists
    if (!board.items_page.items) {
      console.error("No items found in items_page");
      return;
    }

    // extract "das number" for each line
    const dasnumber = board.items_page.items.map(item =>{
      if (!item.column_values) return null;
      const dascolumn = item.column_values.find(col => col.column.title === "DAS Number");
      return dascolumn?.text ?? null;
    });

    console.log("dasnumber:", dasnumber);
  }catch(err){
        console.error("error:", err);
  }
})();
