// import { useEffect, useState } from "react";

// const Table = () => {
//   const [tableData, setTableData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const [sortTableArrow, setTableArrow] = useState(0);
//   const [dateSorted, setDateSorted] = useState([]);

//   const sortTableByDate = (e) => {
//     const id = e.target.id;

//     if (sortTableArrow === 0) {
//       console.log("Clicked Arrow", id);
//       document.getElementById(id).innerHTML = "▼";
//       setTableArrow(1);
//       //   tableData.sort((a, b) => {
//       //     return a.created_at - b.created_at;
//       //   });

//       setDateSorted(
//         tableData.sort((a, b) => {
//           return new Date(a.created_at) - new Date(b.created_at);
//         })
//       );

//       console.log(
//         tableData.sort((a, b) => {
//           return new Date(a.created_at) - new Date(b.created_at);
//         })
//       );
//     } else {
//       console.log("Clicked Arrow", id);
//       document.getElementById(id).innerHTML = "▲";
//       setTableArrow(0);

//       setDateSorted(
//         tableData.sort((a, b) => {
//           return new Date(b.created_at) - new Date(a.created_at);
//         })
//       );

//       console.log(
//         tableData.sort((a, b) => {
//           return new Date(b.created_at) - new Date(a.created_at);
//         })
//       );
//     }
//   };

//   const handleDelete = async (id) => {
//     console.log(id);

//     try {
//       await fetch(`http://localhost:4001/crud/delete/${id}`);
//     } catch (error) {
//       console.log(error.message);
//     } finally {
//       window.location.reload();
//     }
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await fetch("http://localhost:4001/crud/all");

//         if (!response.ok) {
//           throw new Error("Network Response Was Not OK");
//         }

//         const data = await response.json();
//         setTableData(data);
//         console.log(data);
//       } catch (error) {
//         console.log(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return <div class="spinner-border" role="status"></div>;
//   }

//   return (
//     <div>
//       <table class="table">
//         <thead>
//           <tr>
//             <th scope="col">#</th>
//             <th scope="col">
//               created_at
//               <span id="sortTableByDate" onClick={(e) => sortTableByDate(e)}>
//                 ▲
//               </span>
//             </th>
//             <th scope="col">url</th>
//             <th scope="col">Notes</th>
//             <th scope="col">Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tableData.map((item) => (
//             <tr key={item.id}>
//               <th scope="row">{item.id}</th>
//               <td>{new Date(item.created_at).toLocaleString()}</td>
//               <td>{item.url}</td>
//               <td>{item.notes}</td>
//               <td>
//                 <div>
//                   <button
//                     type="button"
//                     class="btn btn-danger"
//                     onClick={() => handleDelete(item.id)}
//                   >
//                     Delete
//                   </button>
//                 </div>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Table;

import { useEffect, useState } from "react";

const Table = () => {
  const [tableData, setTableData] = useState([]);
  const [filteredTable, setFilteredTable] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortAscending, setSortAscending] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [searchNotes, setSearchNotes] = useState("");

  //

  //   TODO ADD SEARCH

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchNotes(e.target.value);

    // const sorted = tableData.filter((data) =>
    //   data.notes.startsWith(searchNotes)
    // );

    // setTableData(sorted);

    if (value.trim() === "") {
      setFilteredTable(tableData);
    } else {
      const filtered = tableData.filter((item) =>
        item.notes.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredTable(filtered);
    }
  };

  const handleSave = async (id) => {
    // console.log(id);

    const updatedURL = inputValue;

    try {
      const response = await fetch(`http://localhost:4001/crud/update/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: updatedURL }),
      });

      if (!response.ok) throw new Error("Failed to update");

      const result = await response.json();

      console.log("Updated succesfully:", result);
    } catch (error) {
      console.log(error.message);
    }

    setEditingId(null);
  };

  // Sort table by date
  const sortTableByDate = () => {
    const sorted = [...tableData].sort((a, b) => {
      return sortAscending
        ? new Date(a.created_at) - new Date(b.created_at)
        : new Date(b.created_at) - new Date(a.created_at);
    });
    setTableData(sorted);
    setSortAscending(!sortAscending); // toggle arrow direction
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:4001/crud/delete/${id}`, {
        method: "DELETE",
      });
      setTableData((prev) => prev.filter((item) => item.id !== id)); // remove from state
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:4001/crud/all");
        if (!response.ok) throw new Error("Network response was not OK");
        const data = await response.json();

        setTableData(data);
        setFilteredTable(data);
      } catch (error) {
        console.error(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="spinner-border" role="status"></div>;
  }

  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Search Notes"
          value={searchNotes}
          onChange={(e) => handleSearch(e)}
        />
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">
              created_at
              <span
                style={{ cursor: "pointer", marginLeft: "5px" }}
                onClick={sortTableByDate}
              >
                {sortAscending ? "▲" : "▼"}
              </span>
            </th>
            <th scope="col">URL</th>
            <th scope="col">Notes</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredTable.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.id}</th>
              <td>{new Date(item.created_at).toLocaleString()}</td>
              <td
                onClick={() => {
                  setEditingId(item.id);
                  setInputValue(item.url);
                }}
              >
                {editingId === item.id ? (
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onBlur={() => handleSave(item.id)}
                  ></input>
                ) : (
                  item.url
                )}
              </td>
              <td>{item.notes}</td>
              <td>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
