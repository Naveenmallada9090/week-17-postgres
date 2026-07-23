import { Client } from "pg";
const pgClient = new Client({
    user: "neomdb_owner",
    password: "npg_6BjcxnWOCeA4",
    port: 5432,
    host: "ep-bitter-fog-avmuywz9-pooler.c-11.us-east-1.aws.neon.tech",
    database: "neondb"
});
async function main() {
    await pgClient.connect();
    const response = await pgClient.query("SELECT * FROM users;");
    console.log(response);
}
//# sourceMappingURL=index.js.map