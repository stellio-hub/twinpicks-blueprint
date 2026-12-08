import { StellioTemplate } from 'src/interfaces';
import {
    getGeoPropertyProp,
    getNumericProp,
    getJsonPropertyProp,
    getMultiRelationshipProp,
    getRelationshipProp,
    getSimpleTextProp,
} from '../../utils/blueprintHelpers';

const entityType = 'Building';

export const BuildingTemplate: StellioTemplate = {
    id: `urn:ngsi-ld:${entityType}:Template`,
    type: 'Template',
    name: {
        ...getSimpleTextProp({ title: 'Nom du bâtiment', friendlyAttributeName: 'Nom' }),
    },
    description: {
        ...getSimpleTextProp({ title: 'Description du bâtiment' }),
    },
    floorArea: {
        ...getNumericProp({ title: 'Surface de plancher (m²)' }, 'MTK'),
    },
    hasSchedule: {
        ...getRelationshipProp({
            formLabel: "Horaires d'ouverture du bâtiment (planning hebdomadaire)",
            targetTemplateObjectId: 'urn:ngsi-ld:WeeklySchedule:Template',
        }),
    },
    /**
     * Une ou plusieurs stations (modèle de données D42) : celle qui a un operatStationCode sert aux DJU et à OPERAT,
     * une station sans code (capteur local) à la température extérieure
     */
    hasWeatherInformation: {
        ...getMultiRelationshipProp({
            formLabel: 'Stations météo (station OPERAT pour les DJU, capteur local éventuel)',
            formLabelPerItem: 'Choisir une station météo',
            listOfAllowedRelationships: ['urn:ngsi-ld:WeatherInformation:Template'],
        }),
    },
    hasUsage: {
        ...getMultiRelationshipProp({
            formLabel: 'Utilisation du bâtiment',
            formLabelPerItem: "Choisir un type d'usage",
            listOfAllowedRelationships: ['urn:ngsi-ld:Usage:Template'],
        }),
    },
    isPartOf: {
        ...getRelationshipProp({
            formLabel: 'Appartient au site',
            targetTemplateObjectId: 'urn:ngsi-ld:Site:Template',
        }),
    },
    location: {
        ...getGeoPropertyProp({
            formLabel: 'Sélectionner le bâtiment sur la carte',
            geometryType: 'Polygon',
        }),
    },
    rnb: {
        ...getJsonPropertyProp({ formLabel: 'Référentiel National des Bâtiments', canSelfInit: true }),
    },
    jsonSchema: {
        type: 'Property',
        value: {
            schemaType: 'Building',
            title: 'Bâtiment',
            required: ['name', 'location'],
            minimum: 1,
            description: 'Jumeau numérique du bâtiment',
        },
    },
};
