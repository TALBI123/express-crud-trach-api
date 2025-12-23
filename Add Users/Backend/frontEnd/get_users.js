const base_url = "http://localhost:2000/api/v1/users";
export const getUsers = async (page, limit) => {
  console.log("fdsfdf");
  const resp = await fetch(`${base_url}?limit=${limit}&page=${page}`);
  const json = await resp.json();
  json.data;
  console.log(json.data);
  //   document.querySelector("tabel").innerHTML += `
  //     <tr>
  //             <td class="center">1</td>
  //             <td class="center">Ettlbi mohamed</td>
  //             <td class="center">Male</td>
  //             <td class="center">Mers elkhir</td>
  //             <td class="center">a few sconds ago</td>
  //             <td class="action center">
  //               <div class="btns">
  //                 <div class="btn-show center" style="--clr: green">
  //                   <i class="fa-solid fa-eye"></i>
  //                 </div>
  //                 <div class="btn-edit center" style="--clr: #4070f4">
  //                   <i class="fa-solid fa-pen-to-square"></i>
  //                 </div>
  //                 <div class="btn-delete center" style="--clr: tomato">
  //                   <i class="fa-solid fa-trash"></i>
  //                 </div>
  //               </div>
  //             </td>
  //           </tr>
  //     `;
};