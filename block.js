( function() {
	const { InspectorControls } = wp.blockEditor;
	const { registerBlockType } = wp.blocks;
	const { createElement } = wp.element;
	const atcbLanguage = window.atcbI18nObj.language;

	const allowedFields = [
    "proKey", "options", "name", "description", "startDate", "startTime", "endDate", "endTime", "timeZone", "location", "status", "sequence", "uid", "availability", "organizer", "attendee", "dates", "recurrence", "recurrence_interval", "recurrence_until", "recurrence_count", "recurrence_byDay", "recurrence_byMonthDay", "recurrence_byMonth", "recurrence_weekstart", "subscribe", "icsFile", "iCalFileName", "created", "updated", "buttonStyle", "inline", "customCss", "buttonsList", "label", "trigger", "listStyle", "hideBackground", "hideIconButton", "hideIconList", "hideIconModal", "hideTextLabelButton", "hideTextLabelList", "hideCheckmark", "size", "lightMode", "language", "customLabels", "images", "hideRichData", "identifier", "bypassWebViewCheck", "hideBranding", "debug", "ty", "rsvp", "inlineRsvp", "blockInteraction", "triggerElement", "keyboardTrigger", "styleLight", "styleDark", "disabled", "hidden", "pastDateHandling", "hideButton", "cspnonce", "proxy", "forceOverlay"
  ];

	// preparing a dynamic date in the future for the default values
	const atcbDefaultDate = (function () {
		const today = new Date();
		const nextDay = new Date();
		nextDay.setDate( today.getDate() + 3 );
		return nextDay.getFullYear() +
		'-' +
		( '0' + ( nextDay.getMonth() + 1 ) ).slice( -2 ) +
		'-' +
		( '0' + nextDay.getDate() ).slice( -2 );
	})();

	// attributes to be added to the button within the editor mode
	const atcbEditorAttr = {
		debug: true,
		blockInteraction: true,
	};

	// defining the default event strings
	const atcbDefaultEventName = window.atcbI18nObj.default.title;
	const atcbDefaultEventLocation = window.atcbI18nObj.default.location;
	const atcbDefaultLanguage = ( function () {
		const supportedLanguages = ['en', 'de', 'nl', 'fa', 'fr', 'es', 'et', 'pt', 'tr', 'zh', 'ar', 'hi', 'pl', 'ro', 'id', 'no', 'fi', 'sv', 'cs', 'ja', 'it', 'ko', 'vi'];
		if ( atcbLanguage != 'en' && atcbLanguage != '' && supportedLanguages.includes(atcbLanguage) ) {
			return ' language="' + atcbLanguage + '"';
		}
		return '';
	} )();

	// defining a language slug for external websites
	const atcbLanguageSlug = ( function () {
		const supportedLanguages = ['en', 'de'];
		if ( atcbLanguage != 'en' && atcbLanguage != '' && supportedLanguages.includes(atcbLanguage) ) {
			return atcbLanguage + '/';
		}
		return '';
	} )();

	// defining a custom icon for the block
	const atcbIconEl = createElement(
		'svg',
		{
			width: 24,
			height: 24,
			viewBox: '0 0 24 24',
		},
		createElement( 'path', {
			d: 'm14.626 4.6159c0-0.33981 0.33589-0.61587 0.75122-0.61587s0.75122 0.27606 0.75122 0.61587v2.6977c0 0.33981-0.33589 0.61587-0.75122 0.61587s-0.75122-0.27606-0.75122-0.61587zm-0.47524 9.8989c0.2383 0 0.43228 0.19398 0.43228 0.43228 0 0.2383-0.19398 0.43228-0.43228 0.43228l-1.686-0.0052-0.0052 1.6835c0 0.2383-0.19398 0.43228-0.43228 0.43228-0.2383 0-0.43228-0.19398-0.43228-0.43228l0.0052-1.6847-1.6835-0.0065c-0.2383 0-0.43228-0.19398-0.43228-0.43228 0-0.2383 0.19398-0.43228 0.43228-0.43228l1.6847 0.0052 0.0052-1.6835c0-0.2383 0.19398-0.43228 0.43228-0.43228s0.43228 0.19398 0.43228 0.43228l-0.0052 1.686zm-6.2951-9.8989c0-0.33981 0.33597-0.61587 0.7513-0.61587s0.75122 0.27606 0.75122 0.61587v2.6977c0 0.33981-0.33589 0.61587-0.75122 0.61587s-0.75122-0.27606-0.75122-0.61587zm-3.0218 5.2847h14.332v-3.1052c0-0.10415-0.04296-0.19918-0.11199-0.2695-0.06903-0.069034-0.16407-0.11199-0.2695-0.11199h-1.3736c-0.23046 0-0.4166-0.18614-0.4166-0.4166s0.18614-0.4166 0.4166-0.4166h1.3736c0.33461 0 0.63795 0.13671 0.85801 0.35677 0.22006 0.22006 0.35669 0.52332 0.35669 0.85793v11.99c0 0.33461-0.13671 0.63795-0.35677 0.85801-0.22006 0.22006-0.5234 0.35677-0.85801 0.35677h-13.569c-0.33461 0-0.63795-0.13671-0.85801-0.35677-0.22006-0.22134-0.35677-0.52476-0.35677-0.85937v-11.989c0-0.33461 0.13671-0.63795 0.35677-0.85801s0.5234-0.35677 0.85801-0.35677h1.4673c0.23046 0 0.4166 0.18614 0.4166 0.4166s-0.18614 0.4166-0.4166 0.4166h-1.4673c-0.10415 0-0.19918 0.042956-0.2695 0.11199-0.069034 0.069034-0.11199 0.16407-0.11199 0.2695zm14.332 0.83457h-14.332v8.0488c0 0.10415 0.042956 0.19918 0.11199 0.2695 0.069034 0.06903 0.16407 0.11199 0.2695 0.11199h13.569c0.10415 0 0.19918-0.04296 0.2695-0.11199 0.06903-0.06903 0.11199-0.16407 0.11199-0.2695zm-8.5996-4.3212c-0.23046 0-0.4166-0.18614-0.4166-0.4166s0.18614-0.4166 0.4166-0.4166h2.7979c0.23046 0 0.4166 0.18614 0.4166 0.4166s-0.18614 0.4166-0.4166 0.4166z',
			strokeWidth: '.079993',
		} )
	);

	// global function to parse the input
	function atcbParseAttributes( name, options, others ) {
		// parse attributes from "others"
		const pattern = /([\w]+)(?:\s?=\s?)?(?:"([^"]+)"|'([^']+)')?/g;
		let match;
		const attributes = {};
		while ( ( match = pattern.exec( others ) ) !== null ) {
			// parsing the attributes, except for unkown attribute, which cannot be used and would even throw an error in some cases (e.g. style)
			if ( match[ 1 ] !== undefined && allowedFields.includes(match[ 1 ]) ) {
				if ( match[ 3 ] ) {
					attributes[ match[ 1 ] ] = match[ 3 ];
				} else if ( match[ 2 ] ) {
					attributes[ match[ 1 ] ] = match[ 2 ];
				} else {
					attributes[ match[ 1 ] ] = "true";
				}
			}
		}
		// validating whether name and options are already set and only take the explicit fields, if not
		if ( attributes[ 'name' ] === undefined && name !== '' ) {
			attributes[ 'name' ] = name;
		}
		if ( attributes[ 'options' ] === undefined ) {
			if ( Array.isArray(options) ) {
				attributes[ 'options' ] = "'" + options.join( "','" ) + "'";
			} else {
				attributes[ 'options' ] = "'" + options.replace( /,/g, "','" ) + "'";
			}
		}
		return attributes;
	}

	// the actual block generation magic
	registerBlockType( 'add-to-calendar/button', {
		title: 'Add to Calendar Button',
		icon: atcbIconEl,
		category: 'widgets',
		keywords: [ 'Button', 'Event', 'Link', window.atcbI18nObj.keywords.k1, window.atcbI18nObj.keywords.k2, window.atcbI18nObj.keywords.k3, window.atcbI18nObj.keywords.k4 ],
		description: window.atcbI18nObj.description,
		textdomain: 'add-to-calendar-button',
		attributes: {
			name: {
				type: 'string',
				default: atcbDefaultEventName,
			},
			options: {
				type: 'array',
				default: ['Apple','Google','iCal','Outlook.com','Microsoft 365','Yahoo'],
			},
			content: {
				type: 'string',
				default: `startDate="${ atcbDefaultDate }"\nlocation="${ atcbDefaultEventLocation }"${ atcbDefaultLanguage }`,
			},
		},
		edit: function ( props ) {
			// first, check the "others" input for name and options and copy them to the respective attributes
			function atcbCheckForNameInOthers(content = '') {
				if ( content === '' ) {
					content = props.attributes.content;
				}
				const inputContentAttributes = atcbParseAttributes( '', [], content );
				if ( inputContentAttributes[ 'name' ] !== undefined ) {
					props.setAttributes( { name: inputContentAttributes[ 'name' ] } );
				}
			}
			function atcbCheckForOptionsInOthers(content = '') {
				if ( content === '' ) {
					content = props.attributes.content;
				}
				const inputContentAttributes = atcbParseAttributes( '', [], content );
				if ( inputContentAttributes[ 'options' ] !== undefined ) {
					const optionsInput = inputContentAttributes[ 'options' ].replace( /['"]+/g, '' ).split( ',' );
					props.setAttributes( { options: optionsInput } );
				}
			}
			// update attributes on change
			function atcbUpdateName( event ) {
				props.setAttributes( { name: event.target.value } );
			}
			function atcbUpdateOptions( event ) {
				const optionsInput = [];
				for ( let i = 0; i < event.target.options.length; i++ ) {
					if ( event.target.options[ i ].selected ) {
						optionsInput.push( event.target.options[ i ].value );
					}
				}
				props.setAttributes( { options: optionsInput } );
			}
			function atcbUpdateOtherParams( event ) {
				props.setAttributes( { content: event.target.value } );
				atcbCheckForNameInOthers(event.target.value);
				atcbCheckForOptionsInOthers(event.target.value);
			}
			// build the form
			return [
				createElement(
					InspectorControls,
					{},
					createElement(
						'div',
						{
							style: {
								padding: '10px 10px 5px 10px',
								fontWeight: '600',
								textDecoration: 'underline',
							},
						},
						window.atcbI18nObj.label
					),
					createElement(
						'div',
						{
							style: {
								padding: '5px 10px 1px 10px',
								fontWeight: '600',
							},
						},
						window.atcbI18nObj.label_name + ':'
					),
					createElement(
						'div',
						{
							style: {
								padding: '5px',
							},
						},
						createElement( 'input', {
							type: 'text',
							value: props.attributes.name,
							onChange: atcbUpdateName,
							style: {
								width: '100%',
							},
						} )
					),
					createElement(
						'div',
						{
							style: {
								padding: '10px 10px 1px 10px',
								fontWeight: '600',
							},
						},
						window.atcbI18nObj.label_options + ':'
					),
					createElement(
						'div',
						{
							style: {
								padding: '5px',
							},
						},
						// create select element with options 'Apple','Google','iCal','Outlook.com','Microsoft 365','Yahoo' and multiselect enabled
						createElement( 'select', {
							multiple: true,
							value: props.attributes.options,
							onChange: atcbUpdateOptions,
							style: {
								width: '100%',
							},
						}, [
							createElement( 'option', { value: 'Apple' }, 'Apple' ),
							createElement( 'option', { value: 'Google' }, 'Google' ),
							createElement( 'option', { value: 'iCal' }, 'iCal' ),
							createElement( 'option', { value: 'Outlook.com' }, 'Outlook.com' ),
							createElement( 'option', { value: 'Microsoft 365' }, 'Microsoft 365' ),
							createElement( 'option', { value: 'Yahoo' }, 'Yahoo' ),
						] )
					),
					createElement(
						'div',
						{
							style: {
								padding: '10px 10px 1px 10px',
								fontWeight: '600',
							},
						},
						window.atcbI18nObj.label_others + ':'
					),
					createElement(
						'div',
						{
							style: {
								padding: '5px',
							},
						},
						createElement( 'textarea', {
							value: props.attributes.content,
							onChange: atcbUpdateOtherParams,
							style: {
								width: '100%',
								minHeight: '200px',
							},
						} )
					),
					createElement(
						'div',
						{
							style: {
								padding: '5px 10px',
							},
						},
						createElement(
							'a',
							{
								target: '_blank',
								href: 'https://add-to-calendar-button.com/' + atcbLanguageSlug + 'configuration',
							},
							window.atcbI18nObj.help + '.'
						)
					),
					createElement(
						'div',
						{
							style: {
								padding: '10px 10px 15px',
								fontWeight: '600',
								fontStyle: 'italic',
							},
						},
						window.atcbI18nObj.note + '!'
					)
				),
				createElement( 'add-to-calendar-button', {
					...atcbEditorAttr,
					...atcbParseAttributes( props.attributes.name, props.attributes.options, props.attributes.content ),
				} ),
			];
		},
		save: function ( props ) {
			return createElement( 'add-to-calendar-button', {
				...atcbParseAttributes( props.attributes.name, props.attributes.options, props.attributes.content ),
			} );
		},
	} );
})();
