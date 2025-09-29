var wms_layers = [];

var lyr_Topografisknorgeskartgrtone_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://wms.geonorge.no/skwms1/wms.topograatone",
                              attributions: ' ',
                              params: {
                                "LAYERS": "topograatone",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Topografisk norgeskart gråtone',
                            popuplayertitle: 'Topografisk norgeskart gråtone',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Topografisknorgeskartgrtone_0, 0]);
var format_KpGjennomfringGrense_1 = new ol.format.GeoJSON();
var features_KpGjennomfringGrense_1 = format_KpGjennomfringGrense_1.readFeatures(json_KpGjennomfringGrense_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpGjennomfringGrense_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpGjennomfringGrense_1.addFeatures(features_KpGjennomfringGrense_1);
var lyr_KpGjennomfringGrense_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpGjennomfringGrense_1, 
                style: style_KpGjennomfringGrense_1,
                popuplayertitle: 'KpGjennomføringGrense',
                interactive: false,
                title: '<img src="styles/legend/KpGjennomfringGrense_1.png" /> KpGjennomføringGrense'
            });
var format_KpGjennomfringSone_2 = new ol.format.GeoJSON();
var features_KpGjennomfringSone_2 = format_KpGjennomfringSone_2.readFeatures(json_KpGjennomfringSone_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpGjennomfringSone_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpGjennomfringSone_2.addFeatures(features_KpGjennomfringSone_2);
var lyr_KpGjennomfringSone_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpGjennomfringSone_2, 
                style: style_KpGjennomfringSone_2,
                popuplayertitle: 'KpGjennomføringSone',
                interactive: false,
                title: '<img src="styles/legend/KpGjennomfringSone_2.png" /> KpGjennomføringSone'
            });
var format_KpArealformlOmrde_3 = new ol.format.GeoJSON();
var features_KpArealformlOmrde_3 = format_KpArealformlOmrde_3.readFeatures(json_KpArealformlOmrde_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpArealformlOmrde_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpArealformlOmrde_3.addFeatures(features_KpArealformlOmrde_3);
var lyr_KpArealformlOmrde_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpArealformlOmrde_3, 
                style: style_KpArealformlOmrde_3,
                popuplayertitle: 'KpArealformålOmråde',
                interactive: false,
    title: 'KpArealformålOmråde<br />\
    <img src="styles/legend/KpArealformlOmrde_3_0.png" /> Boligbebyggelse<br />\
    <img src="styles/legend/KpArealformlOmrde_3_1.png" /> Fritidsbebyggelse<br />\
    <img src="styles/legend/KpArealformlOmrde_3_2.png" /> Sentrumsformål<br />\
    <img src="styles/legend/KpArealformlOmrde_3_3.png" /> Forretninger<br />\
    <img src="styles/legend/KpArealformlOmrde_3_4.png" /> Offentlig eller privat tjenesteyting<br />\
    <img src="styles/legend/KpArealformlOmrde_3_5.png" /> Fritids- og turistformål<br />\
    <img src="styles/legend/KpArealformlOmrde_3_6.png" /> Råstoffutvinning<br />\
    <img src="styles/legend/KpArealformlOmrde_3_7.png" /> Næringsbebyggelse<br />\
    <img src="styles/legend/KpArealformlOmrde_3_8.png" /> Idrettsanlegg<br />\
    <img src="styles/legend/KpArealformlOmrde_3_9.png" /> Andre typer nærmere angitt bebyggelse og anlegg<br />\
    <img src="styles/legend/KpArealformlOmrde_3_10.png" /> Uteoppholdsareal<br />\
    <img src="styles/legend/KpArealformlOmrde_3_11.png" /> Grav og urnelund<br />\
    <img src="styles/legend/KpArealformlOmrde_3_12.png" /> Kombinert bebyggelse og anleggsformål<br />\
    <img src="styles/legend/KpArealformlOmrde_3_13.png" /> Samferdselsanlegg og teknisk infrastruktur (arealer)<br />\
    <img src="styles/legend/KpArealformlOmrde_3_14.png" /> Veg<br />\
    <img src="styles/legend/KpArealformlOmrde_3_15.png" /> Lufthavn <br />\
    <img src="styles/legend/KpArealformlOmrde_3_16.png" /> Havn<br />\
    <img src="styles/legend/KpArealformlOmrde_3_17.png" /> Parkering<br />\
    <img src="styles/legend/KpArealformlOmrde_3_18.png" /> Grønnstruktur<br />\
    <img src="styles/legend/KpArealformlOmrde_3_19.png" /> Naturområde<br />\
    <img src="styles/legend/KpArealformlOmrde_3_20.png" /> Turdrag<br />\
    <img src="styles/legend/KpArealformlOmrde_3_21.png" /> Friområde<br />\
    <img src="styles/legend/KpArealformlOmrde_3_22.png" /> Park<br />\
    <img src="styles/legend/KpArealformlOmrde_3_23.png" /> LNFR<br />\
    <img src="styles/legend/KpArealformlOmrde_3_24.png" /> LNFR<br />\
    <img src="styles/legend/KpArealformlOmrde_3_25.png" /> Bruk og vern av sjø og vassdrag med tilhørende strandsone<br />\
    <img src="styles/legend/KpArealformlOmrde_3_26.png" /> Ferdsel<br />\
    <img src="styles/legend/KpArealformlOmrde_3_27.png" /> Farled<br />\
    <img src="styles/legend/KpArealformlOmrde_3_28.png" /> Småbåthavn<br />\
    <img src="styles/legend/KpArealformlOmrde_3_29.png" /> Fiske<br />\
    <img src="styles/legend/KpArealformlOmrde_3_30.png" /> Akvakultur<br />\
    <img src="styles/legend/KpArealformlOmrde_3_31.png" /> Naturområde<br />\
    <img src="styles/legend/KpArealformlOmrde_3_32.png" /> Friluftsområde<br />\
    <img src="styles/legend/KpArealformlOmrde_3_33.png" /> <br />' });
var format_KpSamferdselLinje_line_4 = new ol.format.GeoJSON();
var features_KpSamferdselLinje_line_4 = format_KpSamferdselLinje_line_4.readFeatures(json_KpSamferdselLinje_line_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KpSamferdselLinje_line_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KpSamferdselLinje_line_4.addFeatures(features_KpSamferdselLinje_line_4);
var lyr_KpSamferdselLinje_line_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KpSamferdselLinje_line_4, 
                style: style_KpSamferdselLinje_line_4,
                popuplayertitle: 'KpSamferdselLinje_line',
                interactive: false,
    title: 'KpSamferdselLinje_line<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_0.png" /> Hovudveg<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_1.png" /> Samleveg<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_2.png" /> Adkomstveg<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_3.png" /> Gang- sykkelveg<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_4.png" /> Gangveg<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_5.png" /> Turveg/turdrag<br />\
    <img src="styles/legend/KpSamferdselLinje_line_4_6.png" /> <br />' });
var format_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5 = new ol.format.GeoJSON();
var features_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5 = format_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.readFeatures(json_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.addFeatures(features_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5);
var lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5, 
                style: style_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5,
                popuplayertitle: 'Basisdata_1532_Giske_25832_FKB-AR5_GML — ArealressursGrenseFiktiv',
                interactive: false,
                title: '<img src="styles/legend/Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.png" /> Basisdata_1532_Giske_25832_FKB-AR5_GML — ArealressursGrenseFiktiv'
            });
var format_AR5MYR_6 = new ol.format.GeoJSON();
var features_AR5MYR_6 = format_AR5MYR_6.readFeatures(json_AR5MYR_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AR5MYR_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AR5MYR_6.addFeatures(features_AR5MYR_6);
var lyr_AR5MYR_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AR5MYR_6, 
                style: style_AR5MYR_6,
                popuplayertitle: 'AR5 MYR',
                interactive: false,
                title: '<img src="styles/legend/AR5MYR_6.png" /> AR5 MYR'
            });
var group_KPA2018 = new ol.layer.Group({
                                layers: [lyr_KpArealformlOmrde_3,lyr_KpSamferdselLinje_line_4,lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5,],
                                fold: 'open',
                                title: 'KPA 2018'});
var group_VidarefringavreguleringsplanKPA45 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Vidareføring av reguleringsplan (KPA 4.5)'});
var group_GjennomfringssoneKPA44 = new ol.layer.Group({
                                layers: [lyr_KpGjennomfringGrense_1,lyr_KpGjennomfringSone_2,],
                                fold: 'open',
                                title: 'Gjennomføringssone (KPA 4.4)'});
var group_BandleggingssoneKPA43 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Bandleggingssone (KPA 4.3)'});
var group_SonemedsrlegeomsynKPA42 = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Sone med særlege omsyn (KPA 4.2)'});
var group_FaresikringsogstysoneKPA41 = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Fare-, sikrings- og støysone (KPA 4.1)'});
var group_100metersbeltet = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: '100-metersbeltet'});

lyr_Topografisknorgeskartgrtone_0.setVisible(true);lyr_KpGjennomfringGrense_1.setVisible(true);lyr_KpGjennomfringSone_2.setVisible(true);lyr_KpArealformlOmrde_3.setVisible(true);lyr_KpSamferdselLinje_line_4.setVisible(true);lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.setVisible(true);lyr_AR5MYR_6.setVisible(true);
var layersList = [lyr_Topografisknorgeskartgrtone_0,group_GjennomfringssoneKPA44,group_KPA2018,lyr_AR5MYR_6];
lyr_KpGjennomfringGrense_1.set('fieldAliases', {'FØRSTEDIGI': 'FØRSTEDIGI', 'KVALITET_M': 'KVALITET_M', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'LENGDE': 'LENGDE', });
lyr_KpGjennomfringSone_2.set('fieldAliases', {'FØRSTEDIGI': 'FØRSTEDIGI', 'HENSYNSONE': 'HENSYNSONE', 'KPGJENNOMF': 'KPGJENNOMF', 'NASJONALAR': 'NASJONALAR', 'NASJONAL00': 'NASJONAL00', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'AREAL': 'AREAL', });
lyr_KpArealformlOmrde_3.set('fieldAliases', {'AREALST': 'AREALST', 'BESKRIVELS': 'BESKRIVELS', 'EIERFORM': 'EIERFORM', 'FØRSTEDIGI': 'FØRSTEDIGI', 'KPAREALFOR': 'KPAREALFOR', 'NASJONALAR': 'NASJONALAR', 'NASJONAL00': 'NASJONAL00', 'OMRNAVN': 'OMRNAVN', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'AREAL': 'AREAL', });
lyr_KpSamferdselLinje_line_4.set('fieldAliases', {'AREALST': 'AREALST', 'FØRSTEDIGI': 'FØRSTEDIGI', 'KVALITET_M': 'KVALITET_M', 'KVALITET_N': 'KVALITET_N', 'NASJONALAR': 'NASJONALAR', 'NASJONAL00': 'NASJONAL00', 'TYPESAMFLI': 'TYPESAMFLI', 'VERTNIV': 'VERTNIV', 'fme_basena': 'fme_basena', 'fme_datase': 'fme_datase', 'LENGDE': 'LENGDE', });
lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.set('fieldAliases', {'gml_id': 'gml_id', 'lokalId': 'lokalId', 'navnerom': 'navnerom', 'versjonId': 'versjonId', 'oppdateringsdato': 'oppdateringsdato', 'datafangstdato': 'datafangstdato', 'registreringsversjon': 'registreringsversjon', 'opphav': 'opphav', });
lyr_AR5MYR_6.set('fieldAliases', {'gml_id': 'gml_id', 'lokalId': 'lokalId', 'navnerom': 'navnerom', 'versjonId': 'versjonId', 'oppdaterin': 'oppdaterin', 'datafangst': 'datafangst', 'registreri': 'registreri', 'opphav': 'opphav', 'arealtype': 'arealtype', 'treslag': 'treslag', 'skogbonite': 'skogbonite', 'grunnforho': 'grunnforho', 'klassifise': 'klassifise', 'verifiseri': 'verifiseri', 'informasjo': 'informasjo', });
lyr_KpGjennomfringGrense_1.set('fieldImages', {'FØRSTEDIGI': '', 'KVALITET_M': '', 'fme_basena': '', 'fme_datase': '', 'LENGDE': '', });
lyr_KpGjennomfringSone_2.set('fieldImages', {'FØRSTEDIGI': 'TextEdit', 'HENSYNSONE': 'TextEdit', 'KPGJENNOMF': 'TextEdit', 'NASJONALAR': 'TextEdit', 'NASJONAL00': 'TextEdit', 'fme_basena': 'TextEdit', 'fme_datase': 'TextEdit', 'AREAL': 'TextEdit', });
lyr_KpArealformlOmrde_3.set('fieldImages', {'AREALST': 'TextEdit', 'BESKRIVELS': 'TextEdit', 'EIERFORM': 'TextEdit', 'FØRSTEDIGI': 'TextEdit', 'KPAREALFOR': 'TextEdit', 'NASJONALAR': 'TextEdit', 'NASJONAL00': 'TextEdit', 'OMRNAVN': 'TextEdit', 'fme_basena': 'TextEdit', 'fme_datase': 'TextEdit', 'AREAL': 'TextEdit', });
lyr_KpSamferdselLinje_line_4.set('fieldImages', {'AREALST': 'TextEdit', 'FØRSTEDIGI': 'TextEdit', 'KVALITET_M': 'TextEdit', 'KVALITET_N': 'TextEdit', 'NASJONALAR': 'TextEdit', 'NASJONAL00': 'TextEdit', 'TYPESAMFLI': 'TextEdit', 'VERTNIV': 'TextEdit', 'fme_basena': 'TextEdit', 'fme_datase': 'TextEdit', 'LENGDE': 'TextEdit', });
lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.set('fieldImages', {'gml_id': '', 'lokalId': '', 'navnerom': '', 'versjonId': '', 'oppdateringsdato': '', 'datafangstdato': '', 'registreringsversjon': '', 'opphav': '', });
lyr_AR5MYR_6.set('fieldImages', {'gml_id': 'TextEdit', 'lokalId': 'TextEdit', 'navnerom': 'TextEdit', 'versjonId': 'TextEdit', 'oppdaterin': 'TextEdit', 'datafangst': 'TextEdit', 'registreri': 'TextEdit', 'opphav': 'TextEdit', 'arealtype': 'TextEdit', 'treslag': 'TextEdit', 'skogbonite': 'TextEdit', 'grunnforho': 'TextEdit', 'klassifise': 'TextEdit', 'verifiseri': 'TextEdit', 'informasjo': 'TextEdit', });
lyr_KpGjennomfringGrense_1.set('fieldLabels', {'FØRSTEDIGI': 'no label', 'KVALITET_M': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'LENGDE': 'no label', });
lyr_KpGjennomfringSone_2.set('fieldLabels', {'FØRSTEDIGI': 'no label', 'HENSYNSONE': 'no label', 'KPGJENNOMF': 'no label', 'NASJONALAR': 'no label', 'NASJONAL00': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'AREAL': 'no label', });
lyr_KpArealformlOmrde_3.set('fieldLabels', {'AREALST': 'no label', 'BESKRIVELS': 'no label', 'EIERFORM': 'no label', 'FØRSTEDIGI': 'no label', 'KPAREALFOR': 'no label', 'NASJONALAR': 'no label', 'NASJONAL00': 'no label', 'OMRNAVN': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'AREAL': 'no label', });
lyr_KpSamferdselLinje_line_4.set('fieldLabels', {'AREALST': 'no label', 'FØRSTEDIGI': 'no label', 'KVALITET_M': 'no label', 'KVALITET_N': 'no label', 'NASJONALAR': 'no label', 'NASJONAL00': 'no label', 'TYPESAMFLI': 'header label - visible with data', 'VERTNIV': 'no label', 'fme_basena': 'no label', 'fme_datase': 'no label', 'LENGDE': 'no label', });
lyr_Basisdata_1532_Giske_25832_FKBAR5_GMLArealressursGrenseFiktiv_5.set('fieldLabels', {'gml_id': 'no label', 'lokalId': 'no label', 'navnerom': 'no label', 'versjonId': 'no label', 'oppdateringsdato': 'no label', 'datafangstdato': 'no label', 'registreringsversjon': 'no label', 'opphav': 'no label', });
lyr_AR5MYR_6.set('fieldLabels', {'gml_id': 'no label', 'lokalId': 'no label', 'navnerom': 'no label', 'versjonId': 'no label', 'oppdaterin': 'no label', 'datafangst': 'no label', 'registreri': 'no label', 'opphav': 'no label', 'arealtype': 'no label', 'treslag': 'no label', 'skogbonite': 'no label', 'grunnforho': 'no label', 'klassifise': 'no label', 'verifiseri': 'no label', 'informasjo': 'no label', });
lyr_AR5MYR_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});