// =============== src/services/db.js =================
import sql from 'mssql';


const cfg = {
server: process.env.SQL_SERVER,
database: process.env.SQL_DATABASE,
user: process.env.SQL_USER,
password: process.env.SQL_PASSWORD,
options: { encrypt: String(process.env.SQL_ENCRYPT || 'false').toLowerCase() === 'true' },
pool: { max: 10, min: 0, idleTimeoutMillis: 30000 },
};


let pool;


export async function ensureDb() {
pool = await sql.connect(cfg);
await pool.request().query(`
IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'InvoiceReissueLog')
CREATE TABLE dbo.InvoiceReissueLog (
Id INT IDENTITY(1,1) PRIMARY KEY,
OurInvoiceNo NVARCHAR(50) NOT NULL,
CuInvoiceNo NVARCHAR(50) NOT NULL,
CuNo NVARCHAR(50) NULL,
WrongBuyerPin NVARCHAR(50) NULL,
WrongBuyerName NVARCHAR(200) NULL,
CorrectBuyerPin NVARCHAR(50) NULL,
CorrectBuyerName NVARCHAR(200) NULL,
InvoiceAmount DECIMAL(18,2) NULL,
RemainingAmount DECIMAL(18,2) NULL,
BaseUrl NVARCHAR(200) NULL,
TransactionResponse NVARCHAR(MAX) NULL,
CreditNoteRequest NVARCHAR(MAX) NULL,
CreditNoteResponse NVARCHAR(MAX) NULL,
NewInvoiceRequest NVARCHAR(MAX) NULL,
NewInvoiceResponse NVARCHAR(MAX) NULL,
Status NVARCHAR(50) NULL,
CreatedAt DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
UpdatedAt DATETIME2 NULL
);
`);
}


export function getPool() { return pool; }


export async function insertLogRow(row) {
const p = getPool();
const r = p.request();
const fields = [
'OurInvoiceNo','CuInvoiceNo','CuNo','WrongBuyerPin','WrongBuyerName','CorrectBuyerPin','CorrectBuyerName','InvoiceAmount','RemainingAmount','BaseUrl','TransactionResponse','CreditNoteRequest','CreditNoteResponse','NewInvoiceRequest','NewInvoiceResponse','Status'
];
fields.forEach((f) => r.input(f, row[f] ?? null));
const result = await r.query(`
INSERT INTO dbo.InvoiceReissueLog (${fields.join(',')})
OUTPUT INSERTED.Id
VALUES (@OurInvoiceNo,@CuInvoiceNo,@CuNo,@WrongBuyerPin,@WrongBuyerName,@CorrectBuyerPin,@CorrectBuyerName,@InvoiceAmount,@RemainingAmount,@BaseUrl,@TransactionResponse,@CreditNoteRequest,@CreditNoteResponse,@NewInvoiceRequest,@NewInvoiceResponse,@Status);
`);
return result.recordset[0].Id;
}


export async function updateLogRow(id, patch) {
const sets = Object.keys(patch).map((k) => `${k} = @${k}`);
const r = getPool().request();
r.input('Id', id);
Object.entries(patch).forEach(([k, v]) => r.input(k, v ?? null));
await r.query(`UPDATE dbo.InvoiceReissueLog SET ${sets.join(', ')}, UpdatedAt = SYSUTCDATETIME() WHERE Id = @Id`);
}


export async function fetchAllLogs() {
const rs = await getPool().request().query('SELECT * FROM dbo.InvoiceReissueLog ORDER BY Id DESC');
return rs.recordset;
}