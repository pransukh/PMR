import { MONTH_3_CHAR_NAME, MONTH_FULL_NAME } from '../constants/Months'

export const formatDate = (inputDate: Date | string , toFormat: string): string => {
    const date = new Date(inputDate);
    if (isNaN(date.getTime())) {
        return '';
    }

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    
    return getFormattedDate(day,month,year, toFormat);
};


function getFormattedDate(
    day: string,
    month: string,
    year: number,
    toFormat: string
) {
    switch (toFormat) {
        case 'DD-MM-YYYY':
            return `${day}-${month}-${year}`;
        
        case 'DD-MMMM-YYYY':
            const monthIndex = parseInt(month, 10) - 1;
            return `${day}-${MONTH_FULL_NAME[monthIndex]}-${year}`;
        
        case 'DD-MMM-YYYY':
            const monthIndex2 = parseInt(month, 10) - 1
            return `${day}-${MONTH_3_CHAR_NAME[monthIndex2]}-${year}`;

        case 'MM-DD-YYYY':
            return `${month}-${day}-${year}`;

        case 'YYYY-MM-DD':
            return `${year}-${month}-${day}`;

        case 'DD/MM/YYYY':
            return `${day}/${month}/${year}`;

        case 'MM/DD/YYYY':
            return `${month}/${day}/${year}`;

        case 'YYYY/MM/DD':
            return `${year}/${month}/${day}`;

        case 'DD MMM YYYY': {
            const monthIndex = parseInt(month, 10) - 1;
            return `${day} ${MONTH_3_CHAR_NAME[monthIndex]} ${year}`;
        }

        case 'MMM DD, YYYY': {
            const monthIndex = parseInt(month, 10) - 1;
            return `${MONTH_3_CHAR_NAME[monthIndex]} ${day}, ${year}`;
        }

        default:
            return `${day}-${month}-${year}`;
    }
}

export function parseDate(dateString: string, format: string): Date {
    let day: number;
    let month: number;
    let year: number;
  
    const parts = dateString.split(/[-/\s]/);
  
    switch (format) {
      case "DD-MM-YYYY":
        day = Number(parts[0]);
        month = Number(parts[1]);
        year = Number(parts[2]);
        break;
  
      case "DD-MMM-YYYY":
        day = Number(parts[0]);
        month =
          MONTH_3_CHAR_NAME.findIndex(
            (m) => m.toLowerCase() === parts[1].toLowerCase()
          ) + 1;
  
        if (month === 0) {
          throw new Error(`Invalid month: ${parts[1]}`);
        }
  
        year = Number(parts[2]);
        break;
  
      case "YYYY-MM-DD":
        year = Number(parts[0]);
        month = Number(parts[1]);
        day = Number(parts[2]);
        break;
  
      case "MM/DD/YYYY":
        month = Number(parts[0]);
        day = Number(parts[1]);
        year = Number(parts[2]);
        break;
  
      default:
        throw new Error("Unsupported date format");
    }
  
    return new Date(year, month - 1, day);
  }

export function addDay(dateString: string,numberOfdays:number,format: string): Date {
    let date = parseDate(dateString,format);
    date.getDate() + numberOfdays;
    return new Date();
}