// ═══════════════════════════════════════════════════════════════════════════
// backup.js — Manual JSON backup & restore for cloud sync via user-chosen service
// ═══════════════════════════════════════════════════════════════════════════
// No external service required. User downloads a JSON file, stores it
// wherever they want (Google Drive, email, USB), and re-imports when needed.

(function() {
  const BACKUP_VERSION = 1;

  async function exportBackup() {
    const records = await window.storage.exportAll();
    const payload = {
      app: "osmica-finance",
      version: BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      recordCount: records.length,
      records: records,
    };
    const json = JSON.stringify(payload, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const ts = new Date().toISOString().replace(/[:.]/g, "-").split("T")[0];
    a.href = url;
    a.download = `osmica-backup-${ts}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    return records.length;
  }

  async function importBackup(file, mode = "merge") {
    const text = await file.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      throw new Error("Fajl nije valjan JSON.");
    }
    if (data.app !== "osmica-finance") {
      throw new Error("Ovo nije Osmica backup fajl.");
    }
    if (!Array.isArray(data.records)) {
      throw new Error("Backup ne sadrži podatke.");
    }
    const count = await window.storage.importAll(data.records, mode);
    return { count, exportedAt: data.exportedAt };
  }

  async function clearAllData() {
    return await window.storage.clearAll();
  }

  window.osmicaBackup = {
    export: exportBackup,
    import: importBackup,
    clear: clearAllData,
  };
})();
