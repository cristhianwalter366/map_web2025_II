ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([342892.669365, 8596242.044470, 705063.652767, 8895696.991745]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_provincia_junin_2 = new ol.format.GeoJSON();
var features_provincia_junin_2 = format_provincia_junin_2.readFeatures(json_provincia_junin_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_provincia_junin_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_provincia_junin_2.addFeatures(features_provincia_junin_2);
var lyr_provincia_junin_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_provincia_junin_2, 
                style: style_provincia_junin_2,
                popuplayertitle: 'provincia_junin',
                interactive: true,
                title: '<img src="styles/legend/provincia_junin_2.png" /> provincia_junin'
            });
var format_ie_junin_3 = new ol.format.GeoJSON();
var features_ie_junin_3 = format_ie_junin_3.readFeatures(json_ie_junin_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_ie_junin_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ie_junin_3.addFeatures(features_ie_junin_3);
var lyr_ie_junin_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ie_junin_3, 
                style: style_ie_junin_3,
                popuplayertitle: 'ie_junin',
                interactive: true,
                title: '<img src="styles/legend/ie_junin_3.png" /> ie_junin'
            });
var format_rios_junin_4 = new ol.format.GeoJSON();
var features_rios_junin_4 = format_rios_junin_4.readFeatures(json_rios_junin_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_rios_junin_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_junin_4.addFeatures(features_rios_junin_4);
var lyr_rios_junin_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_junin_4, 
                style: style_rios_junin_4,
                popuplayertitle: 'rios_junin',
                interactive: true,
                title: '<img src="styles/legend/rios_junin_4.png" /> rios_junin'
            });
var format_carreteras_junin_5 = new ol.format.GeoJSON();
var features_carreteras_junin_5 = format_carreteras_junin_5.readFeatures(json_carreteras_junin_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_carreteras_junin_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_carreteras_junin_5.addFeatures(features_carreteras_junin_5);
var lyr_carreteras_junin_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_carreteras_junin_5, 
                style: style_carreteras_junin_5,
                popuplayertitle: 'carreteras_junin',
                interactive: true,
                title: '<img src="styles/legend/carreteras_junin_5.png" /> carreteras_junin'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_provincia_junin_2.setVisible(true);lyr_ie_junin_3.setVisible(true);lyr_rios_junin_4.setVisible(true);lyr_carreteras_junin_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_provincia_junin_2,lyr_ie_junin_3,lyr_rios_junin_4,lyr_carreteras_junin_5];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_provincia_junin_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'videos': 'videos', 'wikipedia': 'wikipedia', 'fotos': 'fotos', });
lyr_ie_junin_3.set('fieldAliases', {'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_rios_junin_4.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_carreteras_junin_5.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_provincia_junin_2.set('fieldImages', {'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'videos': 'TextEdit', 'wikipedia': 'TextEdit', 'fotos': 'ExternalResource', });
lyr_ie_junin_3.set('fieldImages', {'CODLOCAL': '', 'NOMCPSIG': '', 'FUENTE_LOC': '', 'FTE_LOCD': '', 'X_LONGITUD': '', 'Y_LATITUD': '', 'CORD_YX': '', 'NALT_LOCAL': '', 'CEN_EDU_L': '', 'CODCPSIG': '', });
lyr_rios_junin_4.set('fieldImages', {'Rasgo_Prin': '', 'Rasgo_Secu': '', 'Nombre': '', 'Longitud': '', });
lyr_carreteras_junin_5.set('fieldImages', {'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDDP': 'header label - always visible', 'HECTARES': 'header label - always visible', });
lyr_provincia_junin_2.set('fieldLabels', {'COUNT': 'header label - always visible', 'FIRST_IDPR': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'header label - always visible', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - always visible', 'LAST_FECHA': 'header label - always visible', 'MIN_SHAPE_': 'header label - always visible', 'ha': 'header label - always visible', 'videos': 'header label - always visible', 'wikipedia': 'header label - always visible', 'fotos': 'header label - always visible', });
lyr_ie_junin_3.set('fieldLabels', {'CODLOCAL': 'header label - always visible', 'NOMCPSIG': 'header label - always visible', 'FUENTE_LOC': 'header label - always visible', 'FTE_LOCD': 'header label - always visible', 'X_LONGITUD': 'header label - always visible', 'Y_LATITUD': 'header label - always visible', 'CORD_YX': 'header label - always visible', 'NALT_LOCAL': 'header label - always visible', 'CEN_EDU_L': 'header label - always visible', 'CODCPSIG': 'header label - always visible', });
lyr_rios_junin_4.set('fieldLabels', {'Rasgo_Prin': 'header label - always visible', 'Rasgo_Secu': 'header label - always visible', 'Nombre': 'header label - always visible', 'Longitud': 'header label - always visible', });
lyr_carreteras_junin_5.set('fieldLabels', {'RODADURA': 'header label - always visible', 'COD_DS11': 'header label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'header label - always visible', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'header label - always visible', 'DEP': 'header label - always visible', 'PROV': 'header label - always visible', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'header label - always visible', 'OBS': 'header label - always visible', 'SENTIDO': 'header label - always visible', 'BASE': 'header label - always visible', 'DATA': 'header label - always visible', 'FECHA_ACTU': 'header label - always visible', 'FUENTE': 'header label - always visible', 'COD_RODADU': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_carreteras_junin_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});