// import React, { useState, useEffect, useRef, useMemo } from 'react';
// import { AgGridReact } from 'ag-grid-react';
// import 'ag-grid-community/styles/ag-grid.css';
// import 'ag-grid-community/styles/ag-theme-alpine.css';
// import * as XLSX from 'xlsx';

// const Feedbackdata = () => {
//     const [client, setClient] = useState('');
//     const [stdate, setstDate] = useState('');
//     const [endate, setenDate] = useState('');
//     const [course, setCourse] = useState('');
//     const [code, setCode] = useState('');
//     const [adnum, setAdnum] = useState('');
//     const [trainer, setTrainer] = useState('');
//     const [rowData, setRowData] = useState([]);
//     const [coursecode, setCoursecode] = useState('');
//     const [averageRatings, setAverageRatings] = useState({});
//     const gridRef = useRef();
//     const rowHeight = 30;

//     // Get feedback ID from localStorage
//     const feedbackid = localStorage.getItem('feedbackHeadId');

//     const textToNumberMap = {
//         "Strongly Disagree(1)": 1,
//         "Disagree(2)": 2,
//         "Agree(3)": 3,
//         "Very Good(4)": 4,
//         "Excellent(5)": 5,
//         "Question1": 'Overall, how satisfied are you with this training course?'
//     };

//     const extractNumber = (text) => {
//         return textToNumberMap[text] || 0;
//     };

//     // Column definitions
//     const [columnDefs] = useState([
//         { field: 'id', headerName: 'ID', editable: false, cellStyle: { 'text-align': 'center' }, hide: true },
//         { field: 'participantName', filter: true, headerName: 'Name', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
//         { field: 'participantNumber', filter: true, headerName: 'Mobile Number', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
//         { field: 'participantEmail', filter: true, headerName: 'Email', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
//         { field: 'questionAnswer1', filter: true, headerName: 'Question1', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer2', filter: true, headerName: 'Question2', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer3', filter: true, headerName: 'Question3', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer4', filter: true, headerName: 'Question4', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer5', filter: true, headerName: 'Question5', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer6', filter: true, headerName: 'Question6', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer7', filter: true, headerName: 'Question7', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer8', filter: true, headerName: 'Question8', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer9', filter: true, headerName: 'Question9', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer10', filter: true, headerName: 'Question10', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer11', filter: true, headerName: 'Question11', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer12', filter: true, headerName: 'Question12', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer13', filter: true, headerName: 'Question13', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer14', filter: true, headerName: 'Question14', editable: false, cellStyle: { 'text-align': 'center' } },
//         { field: 'questionAnswer15', filter: true, headerName: 'Question15', editable: false, cellStyle: { 'text-align': 'center' } },
//     ]);

//     const defaultColDef = useMemo(() => {
//         return {
//             flex: 1,
//             minWidth: 170,
//             resizable: true,
//         };
//     }, []);

//     // Calculate average ratings (only for first 11 questions)
//     const calculateAverages = (data) => {
//         if (!data || data.length === 0) return;

//         const averages = {};
//         // Only calculate averages for first 11 questions (rating questions)
//         const ratingQuestionFields = columnDefs
//             .filter((col) => col.field.startsWith("questionAnswer"))
//             .map((col) => col.field)
//             .slice(0, 11); // Only first 11 questions

//         ratingQuestionFields.forEach((field) => {
//             const total = data.reduce((sum, row) => sum + extractNumber(row[field]), 0);
//             const avg = total / data.length || 0;
//             averages[field] = avg.toFixed(2);
//         });

//         setAverageRatings(averages);
//     };

//     // Fetch data on component mount
//     useEffect(() => {
//         if (!feedbackid) {
//             console.error("No feedback ID found in localStorage");
//             return;
//         }

//         fetch(`${window.baseUrl}feedback/getFeedbckRespAndHeadData/${feedbackid}`, {
//             headers: {
//                 Authorization: `Bearer ${localStorage.getItem("token")}`,
//             },
//         })
//             .then((result) => result.json())
//             .then((data) => {
//                 console.log("API Response:", data);
                
//                 if (data && data.length > 0) {
//                     setRowData(data);
//                     setAdnum(data[0]?.adhocId || '');
//                     setCourse(data[0]?.courseName || '');
//                     setCode(data[0]?.courseCode || '');
                    
//                     const mergedField = `${data[0]?.courseCode || ''} - ${data[0]?.courseName || ''}`.trim();
//                     setCoursecode(mergedField);
                    
//                     setClient(data[0]?.companyName || '');
//                     setTrainer(data[0]?.trainerName || '');
                    
//                     const firstEndDateTimestamp = data[0]?.endDate;
//                     const formattedEndDate = firstEndDateTimestamp 
//                         ? new Date(firstEndDateTimestamp).toLocaleDateString('en-GB') 
//                         : '';
//                     setenDate(formattedEndDate);
                    
//                     const firstStartDateTimestamp = data[0]?.startDate;
//                     const formattedStartDate = firstStartDateTimestamp 
//                         ? new Date(firstStartDateTimestamp).toLocaleDateString('en-GB') 
//                         : '';
//                     setstDate(formattedStartDate);
                    
//                     calculateAverages(data);
//                 } else {
//                     console.log("No data received from API");
//                 }
//             })
//             .catch((error) => {
//                 console.error("Error fetching data:", error);
//             });
//     }, [feedbackid]);

//     // Export function
//    // Export function - Replace your existing handleExport function with this
// const handleExport = () => {
//     console.log('Export button clicked');
    
//     if (!rowData || rowData.length === 0) {
//         alert('No data available to export');
//         return;
//     }

//     try {
//         // Question headers mapping
//         const questionHeaders = {
//             'questionAnswer1': 'Overall, how satisfied are you with this training course?',
//             'questionAnswer2': 'Overall, how satisfied are you with the instructor of this class?',
//             'questionAnswer3': 'The instructor was knowledgeable about the subject.',
//             'questionAnswer4': 'The instructor\'s energy and enthusiasm kept the participants actively engaged.',
//             'questionAnswer5': 'The instructor was responsive to participants\' needs and questions.',
//             'questionAnswer6': 'Overall, how satisfied are you with the content of this course?',
//             'questionAnswer7': 'Overall, how satisfied are you with the lab exercises?',
//             'questionAnswer8': 'The labs provided with this course were useful and enhanced my learning.',
//             'questionAnswer9': 'Compared to other lab experiences, how would you rate your experience in this class?',
//             'questionAnswer10': 'What is your confidence level in applying the knowledge/skills taught in this class?',
//             'questionAnswer11': 'How likely are you to recommend this course to others?',
//             'questionAnswer12': 'Would you like to be notified about advanced courses?',
//             'questionAnswer13': 'Length of the program was appropriate.',
//             'questionAnswer14': 'What about this class was most useful to you?',
//             'questionAnswer15': 'Please provide comments about course content and/or lab exercises.',
//         };

//         // Header section with course info and rating scale side by side
//         const headerSection = [
//             ['FEEDBACK REPORT', '', '', 'RATING SCALE'],
//             ['', '', '', '', '', ''],
//             ['Course Information', '', '', 'Rating', 'Description'],
//             ['Course', coursecode || 'N/A', '', '5', 'Excellent'],
//             ['Start Date', stdate || 'N/A', '',  '4', 'Very Good'],
//             ['End Date', endate || 'N/A', '',  '3', 'Agree'],
//             ['Client', client || 'N/A', '',  '2', 'Disagree'],
//             ['Trainer Name', trainer || 'N/A', '', '1', 'Strongly Disagree'],
//             ['Adhoc Number', adnum || 'N/A', '', '', '', '', ''],
//             ['', '', '', '', '', '', ''],
//         ];

//         // Survey responses headers (only first 11 questions)
//         const surveyHeaders = [
//             'Participant Name',
//             'Participant Email',
//             'Participant Number',
//             ...Object.values(questionHeaders).slice(0, 11) // Only first 11 questions
//         ];

//         const extractNumber = (text) => {
//   const match = text?.match(/\((\d+)\)/);
//   return match ? match[1] : '';
// };
//         // Survey data (only first 11 questions)
//         const surveyData = rowData.map(row => [
//             row.participantName || '',
//             row.participantEmail || '',
//             row.participantNumber || '',
//             extractNumber(row.questionAnswer1),
//             extractNumber(row.questionAnswer2),
//             extractNumber(row.questionAnswer3),
//             extractNumber(row.questionAnswer4),
//             extractNumber(row.questionAnswer5),
//             extractNumber(row.questionAnswer6),
//             extractNumber(row.questionAnswer7),
//             extractNumber(row.questionAnswer8),
//             extractNumber(row.questionAnswer9),
//             extractNumber(row.questionAnswer10),
//             extractNumber(row.questionAnswer11),
//         ]);

//         // Survey section
//         const surveySection = [
//             ['SURVEY RESPONSES (Rating Questions Only)'],
//             surveyHeaders,
//             ...surveyData,
//             []
//         ];

//         // Average ratings section (only first 11 questions)
//         const averageSection = [
//             ['AVERAGE RATINGS (Rating Questions Only)'],
//             ['Question', 'Question Text', 'Average Rating']
//         ];

//         // Add individual question averages (only first 11)
//         Object.entries(averageRatings).forEach(([field, average]) => {
//             const questionNum = field.replace('questionAnswer', '');
//             const questionText = questionHeaders[field] || `Question ${questionNum}`;
//             averageSection.push([`Q${questionNum}`, questionText, average]);
//         });

//         // Calculate overall average for rating questions
//         const ratingAverages = Object.values(averageRatings).map(val => parseFloat(val));
//         const overallAverage = ratingAverages.length > 0 
//             ? (ratingAverages.reduce((sum, avg) => sum + avg, 0) / ratingAverages.length).toFixed(2)
//             : 'N/A';
        
//         averageSection.push(['', '', '']);
//         averageSection.push(['OVERALL AVERAGE', 'All Rating Questions (Q1-Q11)', overallAverage]);

//         // Additional Questions Section (Questions 12-15)
//         const additionalQuestionsSection = [
//             [''],
//             ['ADDITIONAL QUESTIONS'],
//             ['']
//         ];

//         // Add each additional question as a separate section
//         const additionalQuestions = ['questionAnswer12', 'questionAnswer13', 'questionAnswer14', 'questionAnswer15'];
        
//         additionalQuestions.forEach((questionField, index) => {
//             const questionNum = 12 + index;
//             const questionText = questionHeaders[questionField];
            
//             // Add question header
//             additionalQuestionsSection.push([`Question ${questionNum}:`, questionText]);
            
//             // Add participant responses
//             rowData.forEach(row => {
//                 const participantName = row.participantName || 'Unknown';
//                 const response = row[questionField] || 'No response';
//                 additionalQuestionsSection.push([participantName, response]);
//             });
            
//             // Add spacing between questions
//             additionalQuestionsSection.push(['']);
//         });

//         // Combine all sections
//         const finalData = [
//             ...headerSection,
//             ...surveySection,
//             [''],
//             ...averageSection,
//             ...additionalQuestionsSection
//         ];

//         // Create worksheet with enhanced formatting
//         const ws = XLSX.utils.aoa_to_sheet(finalData);

//         // Set column widths for better readability
//         ws['!cols'] = [
//             { wpx: 150 }, // Column A - Labels/Questions/Names
//             { wpx: 300 }, // Column B - Course info/Question text/Responses
//             { wpx: 150 }, // Column C - Values/Responses
//             { wpx: 150 }, // Column D - Additional responses
//             { wpx: 150 }, // Column E - Additional responses
//             { wpx: 100 }, // Column F - Rating scale numbers
//             { wpx: 120 }, // Column G - Rating scale descriptions
//             { wpx: 150 }, // Column H and beyond - Survey responses
//             { wpx: 150 },
//             { wpx: 150 },
//             { wpx: 150 },
//             { wpx: 150 },
//             { wpx: 150 }
//         ];

//         // Add some basic styling through cell formatting
//         const range = XLSX.utils.decode_range(ws['!ref']);
        
//         // Style header cells
//         for (let row = 0; row <= 2; row++) {
//             for (let col = 0; col <= range.e.c; col++) {
//                 const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
//                 if (ws[cellAddress]) {
//                     ws[cellAddress].s = {
//                         font: { bold: true, sz: 12 },
//                         alignment: { horizontal: 'center' }
//                     };
//                 }
//             }
//         }

//         // Create workbook
//         const wb = XLSX.utils.book_new();
//         XLSX.utils.book_append_sheet(wb, ws, 'Feedback Report');

//         // Generate filename with current date and time
//         const now = new Date();
//         const dateStr = now.toISOString().split('T')[0];
//         const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');
//         const courseForFilename = (coursecode || 'Course').replace(/[^a-zA-Z0-9]/g, '_');
//         const filename = `FeedbackReport_${courseForFilename}_${dateStr}_${timeStr}.xlsx`;

//         // Export file
//         XLSX.writeFile(wb, filename);
        
//         console.log('Export completed successfully');
//         alert('Feedback report exported successfully!');
        
//     } catch (error) {
//         console.error('Export failed:', error);
//         alert('Export failed. Please try again.');
//     }
// };

//     return (
//         <div className="container-fluid mt-2">
//             <div className='row'>
//                 <div className='col-10'>
//                     <h3>Feedback List</h3>
//                 </div>
//                 <div className='col-2'>
//                     <button className='btn btn-primary' onClick={handleExport}>
//                         Export Data
//                     </button>
//                 </div>
//             </div>
            
//             <div className="row" style={{ display: "flex", justifyContent: "space-evenly", marginTop: '4px' }}>
//                 <div className="col-6 col-md-10">
//                     <div className="row border rounded-3 pb-2">
//                         <div className="col-md-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-1 col-md-5 input-group-text">Course</span>
//                                 <input className="col-md-4 form-control" value={coursecode} readOnly />
//                             </div>
//                         </div>
//                         <div className="col-md-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-1 col-md-5 input-group-text">Start Date</span>
//                                 <input className="col-md-4 form-control" value={stdate} readOnly />
//                             </div>
//                         </div>
//                         <div className="col-md-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-2 col-md-5 input-group-text">End Date</span>
//                                 <input className="col-md-4 form-control" value={endate} readOnly />
//                             </div>
//                         </div>
//                         <div className="col-md-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-2 col-md-5 input-group-text">Adhoc Number</span>
//                                 <input className="col-md-4 form-control" value={adnum} readOnly />
//                             </div>
//                         </div>
//                         <div className="col-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-1 col-md-5 input-group-text">Client Name</span>
//                                 <input className="col-md-4 form-control" value={client} readOnly />
//                             </div>
//                         </div>
//                         <div className="col-md-4 mt-4">
//                             <div className="input-group">
//                                 <span className="col col-sm-2 col-md-5 input-group-text">Trainer Name</span>
//                                 <input className="col-md-4 form-control" value={trainer} readOnly />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             <div className="ag-theme-alpine" style={{ height: 330 }}>
//                 <AgGridReact
//                     ref={gridRef}
//                     rowData={rowData}
//                     columnDefs={columnDefs}
//                     defaultColDef={defaultColDef}
//                     pagination={true}
//                     rowHeight={rowHeight}
//                     paginationPageSize={10}
//                 />
//             </div>
//         </div>
//     );
// };

// export default Feedbackdata;

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import * as XLSX from 'xlsx';

const Feedbackdata = () => {
    const [client, setClient] = useState('');
    const [stdate, setstDate] = useState('');
    const [endate, setenDate] = useState('');
    const [course, setCourse] = useState('');
    const [code, setCode] = useState('');
    const [adnum, setAdnum] = useState('');
    const [trainer, setTrainer] = useState('');
    const [rowData, setRowData] = useState([]);
    const [coursecode, setCoursecode] = useState('');
    const [averageRatings, setAverageRatings] = useState({});
    const gridRef = useRef();
    const rowHeight = 30;

    // Get feedback ID from localStorage
    const feedbackid = localStorage.getItem('feedbackHeadId');

    const textToNumberMap = {
        "Strongly Disagree(1)": 1,
        "Disagree(2)": 2,
        "Agree(3)": 3,
        "Very Good(4)": 4,
        "Excellent(5)": 5,
        "Question1": 'Overall, how satisfied are you with this training course?'
    };

    const extractNumber = (text) => {
        return textToNumberMap[text] || 0;
    };

    // Column definitions
    const [columnDefs] = useState([
        { field: 'id', headerName: 'ID', editable: false, cellStyle: { 'text-align': 'center' }, hide: true },
        { field: 'participantName', filter: true, headerName: 'Name', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
        { field: 'participantNumber', filter: true, headerName: 'Mobile Number', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
        { field: 'participantEmail', filter: true, headerName: 'Email', editable: false, cellStyle: { 'text-align': 'center' }, pinned: true },
        { field: 'questionAnswer1', filter: true, headerName: 'Question1', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer2', filter: true, headerName: 'Question2', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer3', filter: true, headerName: 'Question3', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer4', filter: true, headerName: 'Question4', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer5', filter: true, headerName: 'Question5', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer6', filter: true, headerName: 'Question6', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer7', filter: true, headerName: 'Question7', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer8', filter: true, headerName: 'Question8', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer9', filter: true, headerName: 'Question9', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer10', filter: true, headerName: 'Question10', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer11', filter: true, headerName: 'Question11', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer12', filter: true, headerName: 'Question12', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer13', filter: true, headerName: 'Question13', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer14', filter: true, headerName: 'Question14', editable: false, cellStyle: { 'text-align': 'center' } },
        { field: 'questionAnswer15', filter: true, headerName: 'Question15', editable: false, cellStyle: { 'text-align': 'center' } },
    ]);

    const defaultColDef = useMemo(() => {
        return {
            flex: 1,
            minWidth: 170,
            resizable: true,
        };
    }, []);

    // Calculate average ratings (only for first 11 questions) - UPDATED VERSION
    const calculateAverages = (data) => {
        if (!data || data.length === 0) return;

        const averages = {};
        // Only calculate averages for first 11 questions (rating questions)
        const ratingQuestionFields = columnDefs
            .filter((col) => col.field.startsWith("questionAnswer"))
            .map((col) => col.field)
            .slice(0, 11); // Only first 11 questions

        ratingQuestionFields.forEach((field) => {
            // Filter out participants who skipped this question (have no valid rating)
            const validResponses = data.filter(row => {
                const value = extractNumber(row[field]);
                return value > 0; // Only count responses with valid ratings (1-5)
            });
            
            if (validResponses.length > 0) {
                const total = validResponses.reduce((sum, row) => sum + extractNumber(row[field]), 0);
                const avg = total / validResponses.length; // Divide by number of valid responses, not total participants
                averages[field] = avg.toFixed(2);
            } else {
                averages[field] = 'N/A'; // No valid responses for this question
            }
        });

        setAverageRatings(averages);
    };

    // Fetch data on component mount
    useEffect(() => {
        if (!feedbackid) {
            console.error("No feedback ID found in localStorage");
            return;
        }

        fetch(`${window.baseUrl}feedback/getFeedbckRespAndHeadData/${feedbackid}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        })
            .then((result) => result.json())
            .then((data) => {
                console.log("API Response:", data);
                
                if (data && data.length > 0) {
                    setRowData(data);
                    setAdnum(data[0]?.adhocId || '');
                    setCourse(data[0]?.courseName || '');
                    setCode(data[0]?.courseCode || '');
                    
                    const mergedField = `${data[0]?.courseCode || ''} - ${data[0]?.courseName || ''}`.trim();
                    setCoursecode(mergedField);
                    
                    setClient(data[0]?.companyName || '');
                    setTrainer(data[0]?.trainerName || '');
                    
                    const firstEndDateTimestamp = data[0]?.endDate;
                    const formattedEndDate = firstEndDateTimestamp 
                        ? new Date(firstEndDateTimestamp).toLocaleDateString('en-GB') 
                        : '';
                    setenDate(formattedEndDate);
                    
                    const firstStartDateTimestamp = data[0]?.startDate;
                    const formattedStartDate = firstStartDateTimestamp 
                        ? new Date(firstStartDateTimestamp).toLocaleDateString('en-GB') 
                        : '';
                    setstDate(formattedStartDate);
                    
                    calculateAverages(data);
                } else {
                    console.log("No data received from API");
                }
            })
            .catch((error) => {
                console.error("Error fetching data:", error);
            });
    }, [feedbackid]);

    // Export function - UPDATED VERSION
    const handleExport = () => {
        console.log('Export button clicked');
        
        if (!rowData || rowData.length === 0) {
            alert('No data available to export');
            return;
        }

        try {
            // Question headers mapping
            const questionHeaders = {
                'questionAnswer1': 'Overall, how satisfied are you with this training course?',
                'questionAnswer2': 'Overall, how satisfied are you with the instructor of this class?',
                'questionAnswer3': 'The instructor was knowledgeable about the subject.',
                'questionAnswer4': 'The instructor\'s energy and enthusiasm kept the participants actively engaged.',
                'questionAnswer5': 'The instructor was responsive to participants\' needs and questions.',
                'questionAnswer6': 'Overall, how satisfied are you with the content of this course?',
                'questionAnswer7': 'Overall, how satisfied are you with the lab exercises?',
                'questionAnswer8': 'The labs provided with this course were useful and enhanced my learning.',
                'questionAnswer9': 'Compared to other lab experiences, how would you rate your experience in this class?',
                'questionAnswer10': 'What is your confidence level in applying the knowledge/skills taught in this class?',
                'questionAnswer11': 'How likely are you to recommend this course to others?',
                'questionAnswer12': 'Would you like to be notified about advanced courses?',
                'questionAnswer13': 'Length of the program was appropriate.',
                'questionAnswer14': 'What about this class was most useful to you?',
                'questionAnswer15': 'Please provide comments about course content and/or lab exercises.',
            };

            // Header section with course info and rating scale side by side
            const headerSection = [
                ['FEEDBACK REPORT', '', '', 'RATING SCALE'],
                ['', '', '', '', '', ''],
                ['Course Information', '', '', 'Rating', 'Description'],
                ['Course', coursecode || 'N/A', '', '5', 'Excellent'],
                ['Start Date', stdate || 'N/A', '',  '4', 'Very Good'],
                ['End Date', endate || 'N/A', '',  '3', 'Agree'],
                ['Client', client || 'N/A', '',  '2', 'Disagree'],
                ['Trainer Name', trainer || 'N/A', '', '1', 'Strongly Disagree'],
                ['Adhoc Number', adnum || 'N/A', '', '', '', '', ''],
                ['', '', '', '', '', '', ''],
            ];

            // Survey responses headers (only first 11 questions)
            const surveyHeaders = [
                'Participant Name',
                'Participant Email',
                'Participant Number',
                ...Object.values(questionHeaders).slice(0, 11) // Only first 11 questions
            ];

            // Updated extractNumber function for export
            const extractNumber = (text) => {
                if (!text) return '';
                const match = text.match(/\((\d+)\)/);
                return match ? match[1] : '';
            };

            // Survey data (only first 11 questions)
            const surveyData = rowData.map(row => [
                row.participantName || '',
                row.participantEmail || '',
                row.participantNumber || '',
                extractNumber(row.questionAnswer1),
                extractNumber(row.questionAnswer2),
                extractNumber(row.questionAnswer3),
                extractNumber(row.questionAnswer4),
                extractNumber(row.questionAnswer5),
                extractNumber(row.questionAnswer6),
                extractNumber(row.questionAnswer7),
                extractNumber(row.questionAnswer8),
                extractNumber(row.questionAnswer9),
                extractNumber(row.questionAnswer10),
                extractNumber(row.questionAnswer11),
            ]);

            // Survey section
            const surveySection = [
                ['SURVEY RESPONSES (Rating Questions Only)'],
                surveyHeaders,
                ...surveyData,
                []
            ];

            // Average ratings section (only first 11 questions) - UPDATED VERSION
            const averageSection = [
                ['AVERAGE RATINGS (Rating Questions Only)'],
                ['Question', 'Question Text', 'Average Rating']
            ];

            // Add individual question averages (only first 11) - UPDATED VERSION
            Object.entries(averageRatings).forEach(([field, average]) => {
                const questionNum = field.replace('questionAnswer', '');
                const questionText = questionHeaders[field] || `Question ${questionNum}`;
                averageSection.push([`Q${questionNum}`, questionText, average]);
            });

            // Calculate overall average for rating questions - UPDATED VERSION
            const validAverages = Object.entries(averageRatings)
                .filter(([field, avg]) => avg !== 'N/A' && !isNaN(parseFloat(avg)))
                .map(([field, avg]) => parseFloat(avg));

            const overallAverage = validAverages.length > 0 
                ? (validAverages.reduce((sum, avg) => sum + avg, 0) / validAverages.length).toFixed(2)
                : 'N/A';
            
            averageSection.push(['', '', '', '', '']);
            averageSection.push(['OVERALL AVERAGE', 'All Rating Questions (Q1-Q11)', overallAverage, '', '']);

            // Additional Questions Section (Questions 12-15)
            const additionalQuestionsSection = [
                [''],
                ['ADDITIONAL QUESTIONS'],
                ['']
            ];

            // Add each additional question as a separate section
            const additionalQuestions = ['questionAnswer12', 'questionAnswer13', 'questionAnswer14', 'questionAnswer15'];
            
            additionalQuestions.forEach((questionField, index) => {
                const questionNum = 12 + index;
                const questionText = questionHeaders[questionField];
                
                // Add question header
                additionalQuestionsSection.push([`Question ${questionNum}:`, questionText]);
                
                // Add participant responses
                rowData.forEach(row => {
                    const participantName = row.participantName || 'Unknown';
                    const response = row[questionField] || 'No response';
                    additionalQuestionsSection.push([participantName, response]);
                });
                
                // Add spacing between questions
                additionalQuestionsSection.push(['']);
            });

            // Combine all sections
            const finalData = [
                ...headerSection,
                ...surveySection,
                [''],
                ...averageSection,
                ...additionalQuestionsSection
            ];

            // Create worksheet with enhanced formatting
            const ws = XLSX.utils.aoa_to_sheet(finalData);

            // Set column widths for better readability
            ws['!cols'] = [
                { wpx: 150 }, // Column A - Labels/Questions/Names
                { wpx: 300 }, // Column B - Course info/Question text/Responses
                { wpx: 150 }, // Column C - Values/Responses
                { wpx: 100 }, // Column D - Response Count
                { wpx: 120 }, // Column E - Total Participants
                { wpx: 100 }, // Column F - Rating scale numbers
                { wpx: 120 }, // Column G - Rating scale descriptions
                { wpx: 150 }, // Column H and beyond - Survey responses
                { wpx: 150 },
                { wpx: 150 },
                { wpx: 150 },
                { wpx: 150 },
                { wpx: 150 }
            ];

            // Add some basic styling through cell formatting
            const range = XLSX.utils.decode_range(ws['!ref']);
            
            // Style header cells
            for (let row = 0; row <= 2; row++) {
                for (let col = 0; col <= range.e.c; col++) {
                    const cellAddress = XLSX.utils.encode_cell({ r: row, c: col });
                    if (ws[cellAddress]) {
                        ws[cellAddress].s = {
                            font: { bold: true, sz: 12 },
                            alignment: { horizontal: 'center' }
                        };
                    }
                }
            }

            // Create workbook
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, 'Feedback Report');

            // Generate filename with current date and time
            const now = new Date();
            const dateStr = now.toISOString().split('T')[0];
            const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '-');
            const courseForFilename = (coursecode || 'Course').replace(/[^a-zA-Z0-9]/g, '_');
            const filename = `FeedbackReport_${courseForFilename}_${dateStr}_${timeStr}.xlsx`;

            // Export file
            XLSX.writeFile(wb, filename);
            
            console.log('Export completed successfully');
            alert('Feedback report exported successfully!');
            
        } catch (error) {
            console.error('Export failed:', error);
            alert('Export failed. Please try again.');
        }
    };

    return (
        <div className="container-fluid mt-2">
            <div className='row'>
                <div className='col-10'>
                    <h3>Feedback List</h3>
                </div>
                <div className='col-2'>
                    <button className='btn btn-primary' onClick={handleExport}>
                        Export Data
                    </button>
                </div>
            </div>
            
            <div className="row" style={{ display: "flex", justifyContent: "space-evenly", marginTop: '4px' }}>
                <div className="col-6 col-md-10">
                    <div className="row border rounded-3 pb-2">
                        <div className="col-md-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-1 col-md-5 input-group-text">Course</span>
                                <input className="col-md-4 form-control" value={coursecode} readOnly />
                            </div>
                        </div>
                        <div className="col-md-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-1 col-md-5 input-group-text">Start Date</span>
                                <input className="col-md-4 form-control" value={stdate} readOnly />
                            </div>
                        </div>
                        <div className="col-md-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-2 col-md-5 input-group-text">End Date</span>
                                <input className="col-md-4 form-control" value={endate} readOnly />
                            </div>
                        </div>
                        <div className="col-md-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-2 col-md-5 input-group-text">Adhoc Number</span>
                                <input className="col-md-4 form-control" value={adnum} readOnly />
                            </div>
                        </div>
                        <div className="col-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-1 col-md-5 input-group-text">Client Name</span>
                                <input className="col-md-4 form-control" value={client} readOnly />
                            </div>
                        </div>
                        <div className="col-md-4 mt-4">
                            <div className="input-group">
                                <span className="col col-sm-2 col-md-5 input-group-text">Trainer Name</span>
                                <input className="col-md-4 form-control" value={trainer} readOnly />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="ag-theme-alpine" style={{ height: 330 }}>
                <AgGridReact
                    ref={gridRef}
                    rowData={rowData}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    pagination={true}
                    rowHeight={rowHeight}
                    paginationPageSize={10}
                />
            </div>
        </div>
    );
};

export default Feedbackdata;