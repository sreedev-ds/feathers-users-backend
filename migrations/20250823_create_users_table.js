
export async function up(knex) {
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('name').notNullable();
    table.string('email').notNullable().unique();
    table.text('gender').notNullable(); // 'Male' | 'Female' | 'Other'
    table.boolean('deleted').notNullable().defaultTo(false);
    table.timestamps(true, true);
  });

  await knex.raw(
    "ALTER TABLE users ADD CONSTRAINT users_gender_chk CHECK (gender IN ('Male','Female','Other'))"
  );
}

export async function down(knex) {
  await knex.schema.dropTableIfExists('users');
}
