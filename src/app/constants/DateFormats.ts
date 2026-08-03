export enum DATE_FORMAT {
    // Day-Month-Year
    DD_MM_YYYY = 'DD-MM-YYYY',
    DD_SLASH_MM_SLASH_YYYY = 'DD/MM/YYYY',
    DD_DOT_MM_DOT_YYYY = 'DD.MM.YYYY',
    DD_SPACE_MM_SPACE_YYYY = 'DD MM YYYY',

    // Month-Day-Year
    MM_DD_YYYY = 'MM-DD-YYYY',
    MM_SLASH_DD_SLASH_YYYY = 'MM/DD/YYYY',
    MM_DOT_DD_DOT_YYYY = 'MM.DD.YYYY',
    MM_SPACE_DD_SPACE_YYYY = 'MM DD YYYY',

    // Year-Month-Day (ISO style)
    YYYY_MM_DD = 'YYYY-MM-DD',
    YYYY_SLASH_MM_SLASH_DD = 'YYYY/MM/DD',
    YYYY_DOT_MM_DOT_DD = 'YYYY.MM.DD',
    YYYY_MM_DD_HYPHEN = 'YYYY_MM_DD',

    // With month names
    DD_MMM_YYYY = 'DD-MMM-YYYY',          // 01-Jan-2026
    DD_MMM_YYYY_SPACE = 'DD MMM YYYY',    // 01 Jan 2026
    DD_MMMM_YYYY = 'DD-MMMM-YYYY',        // 01-January-2026
    DD_MMMM_YYYY_SPACE = 'DD MMMM YYYY',  // 01 January 2026

    MMM_DD_YYYY = 'MMM-DD-YYYY',          // Jan-01-2026
    MMM_DD_COMMA_YYYY = 'MMM DD, YYYY',   // Jan 01, 2026
    MMMM_DD_YYYY = 'MMMM-DD-YYYY',        // January-01-2026
    MMMM_DD_COMMA_YYYY = 'MMMM DD, YYYY', // January 01, 2026

    // Date + Time
    DD_MM_YYYY_HH_MM = 'DD-MM-YYYY HH:mm',
    DD_MM_YYYY_HH_MM_SS = 'DD-MM-YYYY HH:mm:ss',

    YYYY_MM_DD_HH_MM = 'YYYY-MM-DD HH:mm',
    YYYY_MM_DD_HH_MM_SS = 'YYYY-MM-DD HH:mm:ss',

    ISO_DATE_TIME = 'YYYY-MM-DDTHH:mm:ss',
}