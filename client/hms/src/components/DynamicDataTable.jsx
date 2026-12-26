import { useEffect, useRef } from 'react';
import $ from 'jquery';
import DataTable from 'datatables.net-dt';
import 'datatables.net-dt/css/dataTables.dataTables.css';

// 1. Accept an onDelete callback prop from your parent component
function DynamicDataTable({ data,columnsToBeUsed,columnHeadings, onDelete, onEdit }) {
  const tableRef = useRef(null);
  const dataTableInstance = useRef(null);

  useEffect(() => {
    const dtColumnsArr = columnsToBeUsed;
    dtColumnsArr.push({ 
          data: null, 
          orderable: false,
          searchable: false,
          // 2. Use render to inject a standard HTML string instead of letting DataTables print a React object
          // We embed the unique _id inside a data attribute so jQuery can read it on click
          render: function (row) {
            return `<i class="fa fa-solid fa-pencil text-center" data-id="${row._id}" style="color: darkblue; cursor: pointer;text-align:center"></i>&nbsp;
            <i class="fa fa-solid fa-trash btn-delete" data-id="${row._id}" style="color: red; cursor: pointer;text-align:center"></i>`;
          }
        });
    dataTableInstance.current = new DataTable(tableRef.current, {
      pageLength: 10,
      destroy: true,
      columns: dtColumnsArr
    });

    // 3. Attach a jQuery event listener to target the clicks on our trash icon
    // Using delegate matching ('.btn-delete') ensures clicks work even when switching pages
    $(tableRef.current).on('click', '.btn-delete', function () {
      const id = $(this).data('id');
      if (onDelete) {
        onDelete(id); // Send the ID back up to the parent component
      }
    });
    $(tableRef.current).on('click', '.fa-pencil', function () {
      const id = $(this).data('id');
      if (onEdit) {
        onEdit(id); // Send the ID back up to the parent component
      }
    });

    return () => {
      if (dataTableInstance.current) {
        // Clean up the event listener to prevent memory leaks
        $(tableRef.current).off('click', '.btn-delete');
        dataTableInstance.current.destroy();
      }
    };
  }, [onDelete]); // Re-bind if the callback changes

  useEffect(() => {
    if (dataTableInstance.current && data) {
      dataTableInstance.current.clear();
      dataTableInstance.current.rows.add(data); 
      dataTableInstance.current.draw();
    }
  }, [data]);

  return (
    <div style={{ padding: '20px' }}>
      <table ref={tableRef} className="display" style={{ width: '100%' }}>
        <thead>
          <tr>
            {
                columnHeadings.map((columnHeading,index)=>
                  (
                    <th key={index}>{columnHeading}</th>
                  ))
            }
          </tr>
        </thead>
        <tbody>
          {/* Note: We no longer need to map the <tbody> contents here! */}
          {/* DataTables is now fully controlling row rendering via dataTableInstance.current.rows.add() */}
        </tbody>
      </table>
    </div>
  );
}

export default DynamicDataTable;
