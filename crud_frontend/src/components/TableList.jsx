import React from "react";

const TableList = () => {
  const contractors = [
    {
      id: 1,
      ContractorName: "Sohel",
      Address: "GEC,ctg",
      Phone: "01823012335",
      Website: "https://js.com",
      Email: "js@g.c",
      ContractorType: "Electrical",
      Description: "Cable supplier",
      BillingName: "js enterprise",
      Currency: "500",
      isActive: true,
    },
    {
      id: 2,
      ContractorName: "Habib",
      Address: "Shopping,ctg",
      Phone: "01923012335",
      Website: "https://hr.com",
      Email: "hr@g.c",
      ContractorType: "Computer",
      Description: "computer accessories supplier",
      BillingName: "hr enterprise",
      Currency: "300",
      isActive: false,
    },
  ];
  return (
    <div className="overflow-x-auto rounded-box border-2 border-base-content/5 bg-gray-50 mt-10 mx-10">
      <table className="table">
        {/* head */}
        <thead className="border border-t-0">
          <tr>
            <th className="uppercase py-5">ID</th>
            <th className="uppercase py-5">Contractor Name</th>
            <th className="uppercase py-5">Address</th>
            <th className="uppercase py-5">Phone</th>
            <th className="uppercase py-5">Website</th>
            <th className="uppercase py-5">Email address</th>
            <th className="uppercase py-5">Contractor type</th>
            <th className="uppercase py-5">Description</th>
            <th className="uppercase py-5">Billing Name</th>
            <th className="uppercase py-5">Currency</th>
            <th className="uppercase py-5">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white">
          {/* row 1 */}
          {contractors.map((contractor, id) => {
            return (
              <tr key={id} className="border">
                <th>{contractor.id}</th>
                <td>{contractor.ContractorName}</td>
                <td>{contractor.Address}</td>
                <td>{contractor.Phone}</td>
                <td>{contractor.Website}</td>
                <td>{contractor.Email}</td>
                <td>{contractor.ContractorType}</td>
                <td>{contractor.Description}</td>
                <td>{contractor.BillingName}</td>
                <td>{contractor.Currency}</td>
                <td>
                  <button></button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TableList;
