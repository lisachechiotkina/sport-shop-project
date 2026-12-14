module.exports = async (sequelize) => {
  const models = new Map(
    Object.values(sequelize.models).map((model) => [model.tableName, model])
  );
  const queryInterface = sequelize.getQueryInterface();

  await sequelize.transaction(async (transaction) => {
    await sequelize.query("SELECT pg_advisory_xact_lock(12, 1)", { transaction });

    const columns = await sequelize.query(
      "SELECT table_name, column_name FROM information_schema.columns " +
      "WHERE table_schema = current_schema() AND table_name IN (:tables) " +
      "AND column_name IN ('baseGoodsGroup', 'createdAt', 'updatedAt')",
      {
        replacements: { tables: [...models.keys()] },
        type: sequelize.Sequelize.QueryTypes.SELECT,
        transaction
      }
    );

    for (const { table_name: table, column_name: oldName } of columns) {
      const field = models.get(table).rawAttributes[oldName]?.field;
      if (field && field !== oldName) {
        await queryInterface.renameColumn(table, oldName, field, { transaction });
      }
    }
  });
};
