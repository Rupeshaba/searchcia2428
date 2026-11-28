export default async function handler(req, res) {
  const roll = String(req.query.roll || '').trim();

  if (!/^\d{4,20}$/.test(roll)) {
    return res.status(400).json({ success: false, message: 'Sahi roll number daalo (sirf numbers)' });
  }

  try {
    const r = await fetch('https://lnmuniversity.com/ugentrance23/photo/Manager.aspx/GetTableData', {
      method: 'POST',
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'user-agent': 'Mozilla/5.0',
        'origin': 'https://lnmuniversity.com',
        'referer': 'https://lnmuniversity.com/ugentrance23/photo/Manager.aspx'
      },
      body: JSON.stringify({
        dbName: 'TempDBlnmu',
        schemaName: 'dbo',
        tableName: 'CIA_SEM_V_2428_new',
        page: 1,
        pageSize: 100,
        sortColumn: '',
        sortOrder: 'ASC',
        searchKeyword: roll
      })
    });

    const json = await r.json();
    const rows = (json?.d?.rows || []).filter(row => String(row.rollno) === roll);

    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
    return res.status(200).json({ success: true, rows });
  } catch (err) {
    return res.status(502).json({ success: false, message: 'LNMU server se connect nahi ho paaya, thodi der baad try karo' });
  }
}
