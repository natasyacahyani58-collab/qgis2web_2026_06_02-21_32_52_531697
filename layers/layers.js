ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([116.725538, -9.155575, 118.431675, -8.080526]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_ADMINISTRASIKECAMATAN_AR_1 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_1 = format_ADMINISTRASIKECAMATAN_AR_1.readFeatures(json_ADMINISTRASIKECAMATAN_AR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_1.addFeatures(features_ADMINISTRASIKECAMATAN_AR_1);
var lyr_ADMINISTRASIKECAMATAN_AR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_1, 
                style: style_ADMINISTRASIKECAMATAN_AR_1,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR',
                interactive: true,
    title: 'ADMINISTRASIKECAMATAN_AR<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_1_0.png" /> 0,004 - 0,0116<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_1_1.png" /> 0,0116 - 0,0179<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_1_2.png" /> 0,0179 - 0,0254<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_1_3.png" /> 0,0254 - 0,0334<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_1_4.png" /> 0,0334 - 0,0649<br />' });
var format_ADMINISTRASIKECAMATAN_LN_2 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_LN_2 = format_ADMINISTRASIKECAMATAN_LN_2.readFeatures(json_ADMINISTRASIKECAMATAN_LN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_ADMINISTRASIKECAMATAN_LN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_LN_2.addFeatures(features_ADMINISTRASIKECAMATAN_LN_2);
var lyr_ADMINISTRASIKECAMATAN_LN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_LN_2, 
                style: style_ADMINISTRASIKECAMATAN_LN_2,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_LN',
                interactive: true,
                title: '<img src="styles/legend/ADMINISTRASIKECAMATAN_LN_2.png" /> ADMINISTRASIKECAMATAN_LN'
            });
var format_JALAN_LN_25K_3 = new ol.format.GeoJSON();
var features_JALAN_LN_25K_3 = format_JALAN_LN_25K_3.readFeatures(json_JALAN_LN_25K_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_JALAN_LN_25K_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JALAN_LN_25K_3.addFeatures(features_JALAN_LN_25K_3);
var lyr_JALAN_LN_25K_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JALAN_LN_25K_3, 
                style: style_JALAN_LN_25K_3,
                popuplayertitle: 'JALAN_LN_25K',
                interactive: true,
    title: 'JALAN_LN_25K<br />\
    <img src="styles/legend/JALAN_LN_25K_3_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JALAN_LN_25K_3_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JALAN_LN_25K_3_2.png" /> Jalan Lain<br />\
    <img src="styles/legend/JALAN_LN_25K_3_3.png" /> Jalan Lokal<br />\
    <img src="styles/legend/JALAN_LN_25K_3_4.png" /> Jalan Setapak<br />\
    <img src="styles/legend/JALAN_LN_25K_3_5.png" /> <br />' });
var format_PENDIDIKAN_PT_25K_4 = new ol.format.GeoJSON();
var features_PENDIDIKAN_PT_25K_4 = format_PENDIDIKAN_PT_25K_4.readFeatures(json_PENDIDIKAN_PT_25K_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_PENDIDIKAN_PT_25K_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PENDIDIKAN_PT_25K_4.addFeatures(features_PENDIDIKAN_PT_25K_4);
var lyr_PENDIDIKAN_PT_25K_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PENDIDIKAN_PT_25K_4, 
                style: style_PENDIDIKAN_PT_25K_4,
                popuplayertitle: 'PENDIDIKAN_PT_25K',
                interactive: true,
    title: 'PENDIDIKAN_PT_25K<br />\
    <img src="styles/legend/PENDIDIKAN_PT_25K_4_0.png" /> Pendidikan/Penelitian Lainnya<br />\
    <img src="styles/legend/PENDIDIKAN_PT_25K_4_1.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_1.setVisible(true);lyr_ADMINISTRASIKECAMATAN_LN_2.setVisible(true);lyr_JALAN_LN_25K_3.setVisible(true);lyr_PENDIDIKAN_PT_25K_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_ADMINISTRASIKECAMATAN_AR_1,lyr_ADMINISTRASIKECAMATAN_LN_2,lyr_JALAN_LN_25K_3,lyr_PENDIDIKAN_PT_25K_4];
lyr_ADMINISTRASIKECAMATAN_AR_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_ADMINISTRASIKECAMATAN_LN_2.set('fieldAliases', {'KARKTR': 'KARKTR', 'STSBTS': 'STSBTS', 'FCODE': 'FCODE', 'KELAS': 'KELAS', 'UUPP': 'UUPP', 'LOKASI': 'LOKASI', 'REMARK': 'REMARK', 'NAMOBJ': 'NAMOBJ', 'ADMIN1': 'ADMIN1', 'ADMIN2': 'ADMIN2', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'WAKLD1': 'WAKLD1', 'WAKLD2': 'WAKLD2', 'WADKC1': 'WADKC1', 'WADKC2': 'WADKC2', 'WAKBK1': 'WAKBK1', 'WAKBK2': 'WAKBK2', 'WAPRO1': 'WAPRO1', 'WAPRO2': 'WAPRO2', 'TIPTBT': 'TIPTBT', 'PJGBTS': 'PJGBTS', 'KLBADM': 'KLBADM', 'TIPLOK': 'TIPLOK', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_JALAN_LN_25K_3.set('fieldAliases', {'NAMRJL': 'NAMRJL', 'KONRJL': 'KONRJL', 'MATRJL': 'MATRJL', 'FGSRJL': 'FGSRJL', 'UTKRJL': 'UTKRJL', 'TOLRJL': 'TOLRJL', 'WLYRJL': 'WLYRJL', 'AUTRJL': 'AUTRJL', 'KLSRJL': 'KLSRJL', 'SPCRJL': 'SPCRJL', 'JPARJL': 'JPARJL', 'ARHRJL': 'ARHRJL', 'STARJL': 'STARJL', 'KLLRJL': 'KLLRJL', 'MEDRJL': 'MEDRJL', 'LOCRJL': 'LOCRJL', 'JARRJL': 'JARRJL', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_PENDIDIKAN_PT_25K_4.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'LUAS': 'LUAS', 'KATPDK': 'KATPDK', 'JLPDDK': 'JLPDDK', 'FGGPDK': 'FGGPDK', 'REMARK': 'REMARK', 'FCODE': 'FCODE', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'JJGPDF': 'JJGPDF', 'JNSPDL': 'JNSPDL', });
lyr_ADMINISTRASIKECAMATAN_AR_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_ADMINISTRASIKECAMATAN_LN_2.set('fieldImages', {'KARKTR': '', 'STSBTS': '', 'FCODE': '', 'KELAS': '', 'UUPP': '', 'LOKASI': '', 'REMARK': '', 'NAMOBJ': '', 'ADMIN1': '', 'ADMIN2': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'WAKLD1': '', 'WAKLD2': '', 'WADKC1': '', 'WADKC2': '', 'WAKBK1': '', 'WAKBK2': '', 'WAPRO1': '', 'WAPRO2': '', 'TIPTBT': '', 'PJGBTS': '', 'KLBADM': '', 'TIPLOK': '', 'SHAPE_Leng': '', });
lyr_JALAN_LN_25K_3.set('fieldImages', {'NAMRJL': 'TextEdit', 'KONRJL': 'Range', 'MATRJL': 'Range', 'FGSRJL': 'Range', 'UTKRJL': 'Range', 'TOLRJL': 'Range', 'WLYRJL': 'Range', 'AUTRJL': 'Range', 'KLSRJL': 'Range', 'SPCRJL': 'Range', 'JPARJL': 'Range', 'ARHRJL': 'Range', 'STARJL': 'Range', 'KLLRJL': 'TextEdit', 'MEDRJL': 'Range', 'LOCRJL': 'Range', 'JARRJL': 'Range', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'SHAPE_Leng': 'TextEdit', });
lyr_PENDIDIKAN_PT_25K_4.set('fieldImages', {'NAMOBJ': 'TextEdit', 'LUAS': 'TextEdit', 'KATPDK': 'Range', 'JLPDDK': 'Range', 'FGGPDK': 'Range', 'REMARK': 'TextEdit', 'FCODE': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'JJGPDF': 'Range', 'JNSPDL': 'Range', });
lyr_ADMINISTRASIKECAMATAN_AR_1.set('fieldLabels', {'KDPPUM': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'KDPBPS': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'LUASWH': 'inline label - always visible', 'UUPP': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'KDEBPS': 'inline label - always visible', 'KDEPUM': 'inline label - always visible', 'KDCBPS': 'inline label - always visible', 'KDCPUM': 'inline label - always visible', 'KDBBPS': 'inline label - always visible', 'KDBPUM': 'inline label - always visible', 'WADMKD': 'inline label - always visible', 'WIADKD': 'inline label - always visible', 'WADMKC': 'inline label - always visible', 'WIADKC': 'inline label - always visible', 'WADMKK': 'inline label - always visible', 'WIADKK': 'inline label - always visible', 'WADMPR': 'inline label - always visible', 'WIADPR': 'inline label - always visible', 'TIPADM': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', 'SHAPE_Area': 'inline label - always visible', });
lyr_ADMINISTRASIKECAMATAN_LN_2.set('fieldLabels', {'KARKTR': 'inline label - always visible', 'STSBTS': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'KELAS': 'inline label - always visible', 'UUPP': 'inline label - always visible', 'LOKASI': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'NAMOBJ': 'inline label - always visible', 'ADMIN1': 'inline label - always visible', 'ADMIN2': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'WAKLD1': 'inline label - always visible', 'WAKLD2': 'inline label - always visible', 'WADKC1': 'inline label - always visible', 'WADKC2': 'inline label - always visible', 'WAKBK1': 'inline label - always visible', 'WAKBK2': 'inline label - always visible', 'WAPRO1': 'inline label - always visible', 'WAPRO2': 'inline label - always visible', 'TIPTBT': 'inline label - always visible', 'PJGBTS': 'inline label - always visible', 'KLBADM': 'inline label - always visible', 'TIPLOK': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', });
lyr_JALAN_LN_25K_3.set('fieldLabels', {'NAMRJL': 'inline label - always visible', 'KONRJL': 'inline label - always visible', 'MATRJL': 'inline label - always visible', 'FGSRJL': 'inline label - always visible', 'UTKRJL': 'inline label - always visible', 'TOLRJL': 'inline label - always visible', 'WLYRJL': 'inline label - always visible', 'AUTRJL': 'inline label - always visible', 'KLSRJL': 'inline label - always visible', 'SPCRJL': 'inline label - always visible', 'JPARJL': 'inline label - always visible', 'ARHRJL': 'inline label - always visible', 'STARJL': 'inline label - always visible', 'KLLRJL': 'inline label - always visible', 'MEDRJL': 'inline label - always visible', 'LOCRJL': 'inline label - always visible', 'JARRJL': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'SHAPE_Leng': 'inline label - always visible', });
lyr_PENDIDIKAN_PT_25K_4.set('fieldLabels', {'NAMOBJ': 'inline label - always visible', 'LUAS': 'inline label - always visible', 'KATPDK': 'inline label - always visible', 'JLPDDK': 'inline label - always visible', 'FGGPDK': 'inline label - always visible', 'REMARK': 'inline label - always visible', 'FCODE': 'inline label - always visible', 'SRS_ID': 'inline label - always visible', 'LCODE': 'inline label - always visible', 'METADATA': 'inline label - always visible', 'JJGPDF': 'inline label - always visible', 'JNSPDL': 'inline label - always visible', });
lyr_PENDIDIKAN_PT_25K_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});