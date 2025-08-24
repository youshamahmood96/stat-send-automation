import * as XLSX from 'xlsx';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { join } from 'path';

dotenv.config();

async function sendWeeklyMessage() {
  const filePath = join(__dirname, '..', 'assets', 'stats.xlsx');
  
  try {
    // const buffer = readFileSync(filePath);
    
    // // Parse Excel
    // const workbook = XLSX.read(buffer);
    // console.log('Available sheets:', workbook.SheetNames);
    // const sheet = workbook.Sheets[workbook.SheetNames[0]];
    // const jsonData = XLSX.utils.sheet_to_json(sheet);
    // console.log('Parsed data rows:', jsonData.length);
    // console.log(jsonData)
    
    // // Apply your logic
    // const message = processData(jsonData);
    
    // Send to Discord
    await fetch(process.env.DISCORD_WEBHOOK!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        content: "test"
      })
    });

    console.log('Message sent successfully');
  } catch (error) {
    console.error('Error reading or processing Excel file:', error);
    throw error;
  }
}

/**
 * Processes the Excel data into a formatted message
 * @param {any[]} jsonData - The parsed Excel data as JSON
 * @returns {string} The formatted message string
 */
const processData = (jsonData: any[]) => {
    const message = jsonData.map((item: any) => {
        return `**${item['Name']}**\n${item['Message']}`;
    }).join('\n');
    return message;
}

/**
 * Main execution function
 */
(async () => {
    try {
        await sendWeeklyMessage();
    } catch (error) {
        console.error('Error sending message:', error);
        process.exit(1);
    }
})();