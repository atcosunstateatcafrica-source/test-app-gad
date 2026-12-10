# Data Retention Schedule

- Payment records: retain for 7 years, then delete them permanently from the database and backups.
- Log archives: pseudonymise after 12 months; anonymise or delete after 7 years.
- Deletion is irreversible: records are erased from primary storage, and backups are purged in the next backup rotation.
