import { StellioTemplate } from 'src/interfaces';
import { getJsonPropertyProp, getSimpleTextProp } from '../../utils/blueprintHelpers';

const entityType = 'Usage';

/**
 * Usage d'un bâtiment, issu de la nomenclature du tenant (une par tenant : M57 pour les collectivités, catégories
 * d'activité OPERAT pour un parc tertiaire), comme dans le blueprint utility-management (modèle de données D44)
 */
export const UsageTemplate: StellioTemplate = {
    id: `urn:ngsi-ld:${entityType}:Template`,
    type: 'Template',
    name: {
        ...getSimpleTextProp({ title: "Nom de l'usage", friendlyAttributeName: 'Nom' }),
    },
    code: {
        ...getSimpleTextProp({ title: "Code de l'usage (optionnel)" }),
    },
    nomenclatureSource: {
        ...getSimpleTextProp({ title: 'Source de nomenclature (optionnel, ex. M57, OPERAT)' }),
    },
    description: {
        ...getSimpleTextProp({ title: "Précisions sur l'usage (optionnel)" }),
    },
    /**
     * Seuils des détections du tableau de bord pour les bâtiments de cet usage, partiels : un seuil
     * absent garde sa valeur par défaut. Un bâtiment à plusieurs usages applique le plus exigeant.
     * Clés : co2Watch, co2Action (ppm), comfortTolerance, comfortMin, comfortMax (°C),
     * closedConsumptionPercent, consumptionDriftPercent (%), sensorSilentAfterHours (h),
     * deliveryPointSilentAfterDays, subMeterSilentAfterDays (jours).
     */
    thresholds: {
        ...getJsonPropertyProp({
            formLabel: 'Seuils des détections (vide : valeurs par défaut)',
            canSelfInit: true,
        }),
    },

    jsonSchema: {
        type: 'Property',
        value: {
            schemaType: entityType,
            title: 'Usage',
            required: ['name'],
            description: "Usage d'un bâtiment ou d'un asset, issu de la nomenclature du tenant.",
            minimum: 0,
            identifier: 'name',
        },
    },
};
