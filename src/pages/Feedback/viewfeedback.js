
import React, { useState, useEffect, useRef, useMemo,useCallback} from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useNavigate } from 'react-router-dom';

const App = () => {
  const gridRef = useRef();
  const rowHeight = 30;
  const navigate = useNavigate();
  const [rowData, setRowData] = useState();
  const [columnDefs, setColumnDefs] = useState([
  {field: 'adhocId',headerName : 'ADHOC ID',cellStyle: {'text-align':'center'},pinned:true},
  //{field: 'uuid',headerName : 'FEEDBACK URL',cellStyle: {'text-align':'center'},pinned:true},
  {
  field: 'uuid',
  headerName: 'FEEDBACK URL',
  cellStyle: { textAlign: 'center' },
  pinned: true,
  cellRenderer: (params) => {
    const uuid = params.value;
    const url = `https://stu.globalknowledgetech.com:8643/feedback/${uuid}`;

    return (
      <a href={url} target="_blank" rel="noopener noreferrer">
        {url}
      </a>
    );
  }
},
   {field:'companyName',filter:true,headerName:'COMPANY NAME',cellStyle: {'text-align':'center'}},
   {field:'courseCode',filter:true,headerName:'COURSE CODE',cellStyle: {'text-align':'center'}},
   {field: 'courseName', filter: true,headerName:'COURSE NAME',cellStyle: {'text-align':'center'}},
   {field: 'trainerName', filter: true,headerName:'TRAINER',cellStyle: {'text-align':'center'}},
   { field: "startDate", headerName: 'START DATE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 ,valueFormatter: (params) => {
    const date = new Date(params.value);
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
    const year = date.getFullYear(); // Get full year
    return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
} },
   { field: "endDate", headerName: 'END DATE', filter: true, cellStyle: { 'text-align': 'center' },minWidth: 170 ,valueFormatter: (params) => {
    const date = new Date(params.value);
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed)
    const year = date.getFullYear(); // Get full year
    return `${day}-${month}-${year}`; // Format as dd-mm-yyyy
} },
]);

const update = feedbackHeadId => {
    localStorage.setItem("feedbackHeadId", feedbackHeadId);
    navigate("/feedbackdata");
    console.log(feedbackHeadId);
    
};

const onQuickFilterChanged = useCallback((event) => {
    if (gridRef.current && gridRef.current.api) {
     
      gridRef.current.api.setQuickFilter(event.target.value);
    }
  }, []);

 const defaultColDef = useMemo(() => {
  return {
    flex: 1,
    minWidth: 100,
    resizable:true,
  };
}, []);

useEffect(() => {
  fetch(`${window.baseUrl}feedback/getFeedbackHeadData`,{
    headers: {
      'Authorization': `Bearer ${localStorage.getItem("token")}`
    }
  })
  .then(result => result.json())
  .then(rowData => setRowData(rowData))
}, []);

const onRowDoubleClicked = useCallback((event) => {

    update(event.data.feedbackHeadId); // Navigate when a row is double-clicked
    
}, []);

 return (
  <div>
{/* <SageMenu/> */}
<h3>Training List</h3>
<div className ='col-2 ' style={{marginLeft:'5px'}}><input
            type="text"
            className="form-control"
            placeholder="Quick Filter..."
            onChange={onQuickFilterChanged}
            
            style={{ marginBottom: '-12px',marginTop:'4px' }}
          />
</div>
  <div   className="ag-theme-alpine" style={{ height: 400}}>  
       <AgGridReact
           ref={gridRef}
           rowData={rowData}
           columnDefs={columnDefs}
           defaultColDef={defaultColDef}
            pagination={true}
            rowHeight={rowHeight}
           paginationPageSize={10}
           onRowDoubleClicked={onRowDoubleClicked}
           />
     </div>
   </div>
 );
};

export default App;

// import React, { useState, useEffect, useMemo, useCallback } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { 
//   FaSearch, 
//   FaCalendarAlt, 
//   FaUser, 
//   FaBuilding, 
//   FaBook, 
//   FaFilter, 
//   FaTimes,
//   FaChevronLeft,
//   FaChevronRight
// } from 'react-icons/fa';

// const TrainingCards = () => {
//   const navigate = useNavigate();
//   const [rowData, setRowData] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [filters, setFilters] = useState({
//     companyName: '',
//     courseCode: '',
//     courseName: '',
//     trainerName: '',
//     startDate: '',
//     endDate: ''
//   });
//   const [showFilters, setShowFilters] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10; // Changed from 6 to 10

//   // Fetch data from API
//   useEffect(() => {
//     fetch(`${window.baseUrl}feedback/getFeedbackHeadData`, {
//       headers: {
//         'Authorization': `Bearer ${localStorage.getItem("token")}`
//       }
//     })
//     .then(result => result.json())
//     .then(rowData => setRowData(rowData))
//     .catch(error => {
//       console.error('Error fetching data:', error);
//       setRowData([]);
//     });
//   }, []);

//   // Format date function
//   const formatDate = (dateString) => {
//     if (!dateString) return '';
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return dateString;
//     const day = String(date.getDate()).padStart(2, '0');
//     const month = String(date.getMonth() + 1).padStart(2, '0');
//     const year = date.getFullYear();
//     return `${day}-${month}-${year}`;
//   };

//   // Helper function to format date for comparison (YYYY-MM-DD)
//   const formatDateForComparison = (dateString) => {
//     if (!dateString) return '';
//     const date = new Date(dateString);
//     if (isNaN(date.getTime())) return '';
//     return date.toISOString().split('T')[0]; // Returns YYYY-MM-DD format
//   };

//   // Filter data based on search and filters
//   const filteredData = useMemo(() => {
//     return rowData.filter(item => {
//       // Search filter
//       const matchesSearch = searchTerm === '' || 
//         Object.values(item).some(value => 
//           value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
//         );
      
//       // Advanced filters
//       const matchesFilters = Object.entries(filters).every(([key, value]) => {
//         if (value === '') return true;
        
//         // Handle date filtering properly
//         if (key === 'startDate') {
//           const itemStartDate = formatDateForComparison(item.startDate);
//           return itemStartDate >= value;
//         }
        
//         if (key === 'endDate') {
//           const itemEndDate = formatDateForComparison(item.endDate);
//           return itemEndDate <= value;
//         }
        
//         // Handle text filtering
//         const itemValue = item[key];
//         if (!itemValue) return false;
//         return itemValue.toString().toLowerCase().includes(value.toLowerCase());
//       });
      
//       return matchesSearch && matchesFilters;
//     });
//   }, [rowData, searchTerm, filters]);

//   // Pagination
//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const paginatedData = filteredData.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   // Reset to first page when filters change
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [searchTerm, filters]);

//   const handleFilterChange = useCallback((field, value) => {
//     setFilters(prev => ({ ...prev, [field]: value }));
//   }, []);

//   const clearFilters = useCallback(() => {
//     setFilters({
//       companyName: '',
//       courseCode: '',
//       courseName: '',
//       trainerName: '',
//       startDate: '',
//       endDate: ''
//     });
//     setSearchTerm('');
//     setCurrentPage(1);
//   }, []);

//   const handleCardDoubleClick = useCallback((feedbackHeadId) => {
//     localStorage.setItem("feedbackHeadId", feedbackHeadId);
//     navigate("/feedbackdata");
//   }, [navigate]);

//   const onQuickFilterChanged = useCallback((event) => {
//     setSearchTerm(event.target.value);
//   }, []);

//   const styles = {
//     container: {
//       padding: '24px',
//       backgroundColor: '#f8f9fa',
//       minHeight: '100vh',
//       fontFamily: 'Arial, sans-serif'
//     },
//     maxWidth: {
//       maxWidth: '1200px',
//       margin: '0 auto'
//     },
//     header: {
//       fontSize: '24px',
//       fontWeight: 'bold',
//       color: '#333',
//       marginBottom: '24px'
//     },
//     controlsContainer: {
//       backgroundColor: 'white',
//       borderRadius: '8px',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//       padding: '16px',
//       marginBottom: '24px'
//     },
//     controlsRow: {
//       display: 'flex',
//       gap: '16px',
//       flexWrap: 'wrap',
//       alignItems: 'center'
//     },
//     searchContainer: {
//       position: 'relative',
//       flex: '1',
//       minWidth: '200px'
//     },
//     searchInput: {
//       width: '100%',
//       paddingLeft: '40px',
//       paddingRight: '16px',
//       paddingTop: '8px',
//       paddingBottom: '8px',
//       border: '1px solid #ddd',
//       borderRadius: '8px',
//       fontSize: '14px',
//       outline: 'none',
//       boxSizing: 'border-box'
//     },
//     searchIcon: {
//       position: 'absolute',
//       left: '12px',
//       top: '12px',
//       color: '#999'
//     },
//     button: {
//       display: 'flex',
//       alignItems: 'center',
//       gap: '8px',
//       padding: '8px 16px',
//       border: 'none',
//       borderRadius: '8px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       transition: 'background-color 0.2s'
//     },
//     primaryButton: {
//       backgroundColor: '#007bff',
//       color: 'white'
//     },
//     secondaryButton: {
//       backgroundColor: '#6c757d',
//       color: 'white'
//     },
//     filtersContainer: {
//       marginTop: '16px',
//       padding: '16px',
//       backgroundColor: '#f8f9fa',
//       borderRadius: '8px'
//     },
//     filtersGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
//       gap: '16px'
//     },
//     filterGroup: {
//       display: 'flex',
//       flexDirection: 'column'
//     },
//     filterLabel: {
//       fontSize: '14px',
//       fontWeight: '500',
//       color: '#333',
//       marginBottom: '4px'
//     },
//     filterInput: {
//       padding: '8px 12px',
//       border: '1px solid #ddd',
//       borderRadius: '4px',
//       fontSize: '14px',
//       outline: 'none',
//       boxSizing: 'border-box'
//     },
//     resultsCount: {
//       marginBottom: '16px',
//       fontSize: '14px',
//       color: '#666'
//     },
//     cardsGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
//       gap: '24px',
//       marginBottom: '24px'
//     },
//     card: {
//       backgroundColor: 'white',
//       borderRadius: '8px',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
//       border: '1px solid #e9ecef',
//       cursor: 'pointer',
//       transition: 'box-shadow 0.2s, transform 0.2s',
//       overflow: 'hidden'
//     },
//     cardContent: {
//       padding: '24px'
//     },
//     cardHeader: {
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'flex-start',
//       marginBottom: '16px'
//     },
//     badge: {
//       backgroundColor: '#e3f2fd',
//       color: '#1976d2',
//       padding: '6px 12px',
//       borderRadius: '20px',
//       fontSize: '12px',
//       fontWeight: '600'
//     },
//     doubleClickHint: {
//       fontSize: '11px',
//       color: '#999',
//       textAlign: 'right'
//     },
//     cardInfo: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '12px'
//     },
//     infoRow: {
//       display: 'flex',
//       alignItems: 'flex-start',
//       gap: '10px'
//     },
//     iconContainer: {
//       marginTop: '2px'
//     },
//     infoText: {
//       display: 'flex',
//       flexDirection: 'column',
//       flex: 1
//     },
//     infoTitle: {
//       fontWeight: '600',
//       color: '#333',
//       fontSize: '14px',
//       marginBottom: '2px'
//     },
//     infoSubtitle: {
//       fontSize: '12px',
//       color: '#666'
//     },
//     infoValue: {
//       color: '#333',
//       fontSize: '14px'
//     },
//     feedbackSection: {
//       marginTop: '16px',
//       paddingTop: '16px',
//       borderTop: '1px solid #e9ecef'
//     },
//     feedbackLink: {
//       color: '#007bff',
//       textDecoration: 'none',
//       fontSize: '12px',
//       fontWeight: '500'
//     },
//     pagination: {
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       gap: '8px',
//       marginTop: '24px'
//     },
//     paginationButton: {
//       padding: '8px 12px',
//       backgroundColor: 'white',
//       border: '1px solid #ddd',
//       borderRadius: '4px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '4px',
//       transition: 'all 0.2s'
//     },
//     paginationButtonActive: {
//       backgroundColor: '#007bff',
//       color: 'white',
//       border: '1px solid #007bff'
//     },
//     paginationButtonDisabled: {
//       opacity: '0.5',
//       cursor: 'not-allowed'
//     },
//     paginationNumbers: {
//       display: 'flex',
//       gap: '4px'
//     },
//     noResults: {
//       textAlign: 'center',
//       padding: '48px 24px',
//       backgroundColor: 'white',
//       borderRadius: '8px',
//       boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
//     },
//     noResultsText: {
//       color: '#666',
//       fontSize: '18px',
//       marginBottom: '12px'
//     },
//     clearLink: {
//       color: '#007bff',
//       textDecoration: 'underline',
//       cursor: 'pointer',
//       fontSize: '14px'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.maxWidth}>
//         <h3 style={styles.header}>Training List</h3>
        
//         {/* Search and Filter Controls */}
//         <div style={styles.controlsContainer}>
//           <div style={styles.controlsRow}>
//             {/* Search Bar */}
//             <div style={styles.searchContainer}>
//               <FaSearch style={styles.searchIcon} />
//               <input
//                 type="text"
//                 placeholder="Quick Filter..."
//                 style={styles.searchInput}
//                 value={searchTerm}
//                 onChange={onQuickFilterChanged}
//               />
//             </div>
            
//             {/* Filter Toggle */}
//             <button
//               onClick={() => setShowFilters(!showFilters)}
//               style={{...styles.button, ...styles.primaryButton}}
//               onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
//               onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
//             >
//               <FaFilter />
//               Filters
//             </button>
            
//             {/* Clear Filters */}
//             {(searchTerm || Object.values(filters).some(v => v)) && (
//               <button
//                 onClick={clearFilters}
//                 style={{...styles.button, ...styles.secondaryButton}}
//                 onMouseOver={(e) => e.target.style.backgroundColor = '#545b62'}
//                 onMouseOut={(e) => e.target.style.backgroundColor = '#6c757d'}
//               >
//                 <FaTimes />
//                 Clear
//               </button>
//             )}
//           </div>
          
//           {/* Advanced Filters */}
//           {showFilters && (
//             <div style={styles.filtersContainer}>
//               <div style={styles.filtersGrid}>
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>Company</label>
//                   <input
//                     type="text"
//                     placeholder="Filter by company..."
//                     style={styles.filterInput}
//                     value={filters.companyName}
//                     onChange={(e) => handleFilterChange('companyName', e.target.value)}
//                   />
//                 </div>
                
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>Course Code</label>
//                   <input
//                     type="text"
//                     placeholder="Filter by course code..."
//                     style={styles.filterInput}
//                     value={filters.courseCode}
//                     onChange={(e) => handleFilterChange('courseCode', e.target.value)}
//                   />
//                 </div>
                
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>Course Name</label>
//                   <input
//                     type="text"
//                     placeholder="Filter by course name..."
//                     style={styles.filterInput}
//                     value={filters.courseName}
//                     onChange={(e) => handleFilterChange('courseName', e.target.value)}
//                   />
//                 </div>
                
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>Trainer</label>
//                   <input
//                     type="text"
//                     placeholder="Filter by trainer..."
//                     style={styles.filterInput}
//                     value={filters.trainerName}
//                     onChange={(e) => handleFilterChange('trainerName', e.target.value)}
//                   />
//                 </div>
                
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>Start Date From</label>
//                   <input
//                     type="date"
//                     style={styles.filterInput}
//                     value={filters.startDate}
//                     onChange={(e) => handleFilterChange('startDate', e.target.value)}
//                   />
//                 </div>
                
//                 <div style={styles.filterGroup}>
//                   <label style={styles.filterLabel}>End Date Until</label>
//                   <input
//                     type="date"
//                     style={styles.filterInput}
//                     value={filters.endDate}
//                     onChange={(e) => handleFilterChange('endDate', e.target.value)}
//                   />
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>
        
//         {/* Results Count */}
//         <div style={styles.resultsCount}>
//           Showing {paginatedData.length} of {filteredData.length} training{filteredData.length !== 1 ? 's' : ''} 
//           {rowData.length > 0 && ` (${rowData.length} total)`}
//           {totalPages > 1 && ` • Page ${currentPage} of ${totalPages}`}
//         </div>
        
//         {/* Cards Grid */}
//         <div style={styles.cardsGrid}>
//           {paginatedData.map((item) => (
//             <div
//               key={item.adhocId}
//               style={styles.card}
//               onDoubleClick={() => handleCardDoubleClick(item.feedbackHeadId)}
//               onMouseOver={(e) => {
//                 e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
//                 e.currentTarget.style.transform = 'translateY(-2px)';
//               }}
//               onMouseOut={(e) => {
//                 e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
//                 e.currentTarget.style.transform = 'translateY(0)';
//               }}
//             >
//               <div style={styles.cardContent}>
//                 {/* Header */}
//                 <div style={styles.cardHeader}>
//                   <div style={styles.badge}>
//                     {item.adhocId}
//                   </div>
//                   <div style={styles.doubleClickHint}>
//                     Double-click to view feedback
//                   </div>
//                 </div>
                
//                 {/* Course Info */}
//                 <div style={styles.cardInfo}>
//                   <div style={styles.infoRow}>
//                     <div style={styles.iconContainer}>
//                       <FaBook color="#1976d2" />
//                     </div>
//                     <div style={styles.infoText}>
//                       <div style={styles.infoTitle}>{item.courseName || 'N/A'}</div>
//                       <div style={styles.infoSubtitle}>{item.courseCode || 'N/A'}</div>
//                     </div>
//                   </div>
                  
//                   <div style={styles.infoRow}>
//                     <div style={styles.iconContainer}>
//                       <FaBuilding color="#388e3c" />
//                     </div>
//                     <span style={styles.infoValue}>{item.companyName || 'N/A'}</span>
//                   </div>
                  
//                   <div style={styles.infoRow}>
//                     <div style={styles.iconContainer}>
//                       <FaUser color="#7b1fa2" />
//                     </div>
//                     <span style={styles.infoValue}>{item.trainerName || 'N/A'}</span>
//                   </div>
                  
//                   <div style={styles.infoRow}>
//                     <div style={styles.iconContainer}>
//                       <FaCalendarAlt color="#f57c00" />
//                     </div>
//                     <span style={styles.infoValue}>
//                       {formatDate(item.startDate)} - {formatDate(item.endDate)}
//                     </span>
//                   </div>
//                 </div>
                
//                 {/* Feedback Link */}
//                 <div style={styles.feedbackSection}>
//                   <a
//                     href={`https://stu.globalknowledgetech.com:8643/feedback/${item.uuid}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     style={styles.feedbackLink}
//                     onClick={(e) => e.stopPropagation()}
//                     onMouseOver={(e) => e.target.style.textDecoration = 'underline'}
//                     onMouseOut={(e) => e.target.style.textDecoration = 'none'}
//                   >
//                     View Feedback Form →
//                   </a>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
        
//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div style={styles.pagination}>
//             <button
//               onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//               style={{
//                 ...styles.paginationButton,
//                 ...(currentPage === 1 ? styles.paginationButtonDisabled : {})
//               }}
//             >
//               <FaChevronLeft />
//               Previous
//             </button>
            
//             <div style={styles.paginationNumbers}>
//               {[...Array(totalPages)].map((_, i) => (
//                 <button
//                   key={i + 1}
//                   onClick={() => setCurrentPage(i + 1)}
//                   style={{
//                     ...styles.paginationButton,
//                     ...(currentPage === i + 1 ? styles.paginationButtonActive : {})
//                   }}
//                 >
//                   {i + 1}
//                 </button>
//               ))}
//             </div>
            
//             <button
//               onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//               style={{
//                 ...styles.paginationButton,
//                 ...(currentPage === totalPages ? styles.paginationButtonDisabled : {})
//               }}
//             >
//               Next
//               <FaChevronRight />
//             </button>
//           </div>
//         )}
        
//         {/* No Results */}
//         {filteredData.length === 0 && rowData.length > 0 && (
//           <div style={styles.noResults}>
//             <div style={styles.noResultsText}>No training found matching your criteria</div>
//             <span
//               onClick={clearFilters}
//               style={styles.clearLink}
//             >
//               Clear filters to see all training
//             </span>
//           </div>
//         )}
        
//         {/* Loading State */}
//         {rowData.length === 0 && (
//           <div style={styles.noResults}>
//             <div style={styles.noResultsText}>Loading training data...</div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default TrainingCards;