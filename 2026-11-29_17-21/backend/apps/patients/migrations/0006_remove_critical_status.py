from django.db import migrations, models


def migrate_status(apps, schema_editor):
    apps.get_model("patients", "Patient").objects.filter(status="critical").update(status="active")


class Migration(migrations.Migration):
    dependencies = [("patients", "0005_patient_code_shape")]
    operations = [
        migrations.RunPython(migrate_status, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="patient", name="status",
            field=models.CharField(choices=[("active", "active"), ("pending", "pending"), ("archived", "archived")], db_index=True, default="active", max_length=10),
        ),
    ]
